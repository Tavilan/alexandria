import pyarrow.fs as pf,pyarrow.parquet as pq,pyarrow as pa,time,re,requests,fsspec,concurrent.futures as cf
import xml.etree.ElementTree as ET
B=(25.290,43.940,25.375,43.995)
H="https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/"
s=requests.Session()
def ls(p):
    out=[];tok=None
    while 1:
        r=s.get(H,params={"list-type":2,"prefix":p,**({"continuation-token":tok} if tok else {})}).text
        out+=[(k,int(z)) for k,z in re.findall(r"<Key>(.*?)</Key>.*?<Size>(\d+)</Size>",r)]
        m=re.search(r"<NextContinuationToken>(.*?)<",r)
        if not m:return out
        tok=m[1]
fs=fsspec.filesystem("https",client_kwargs={"trust_env":True})
def one(k):
    for a in range(4):
        try:
            f=pq.ParquetFile(fs.open(H+k,block_size=1<<20,cache_type="readahead"));md=f.metadata
            idx={md.schema.column(i).path:i for i in range(md.num_columns)}
            hit=[]
            for g in range(md.num_row_groups):
                st=lambda n:md.row_group(g).column(idx["bbox."+n]).statistics
                if st("xmin").min<B[2] and st("xmax").max>B[0] and st("ymin").min<B[3] and st("ymax").max>B[1]:hit.append(g)
            r=[]
            for g in hit:
                t=f.read_row_group(g);b=t["bbox"].combine_chunks()
                import pyarrow.compute as pc
                m=pc.and_(pc.and_(pc.less(b.field("xmin"),B[2]),pc.greater(b.field("xmax"),B[0])),pc.and_(pc.less(b.field("ymin"),B[3]),pc.greater(b.field("ymax"),B[1])))
                t=t.filter(m)
                if len(t):r.append(t)
            return r
        except Exception as e: err=e;time.sleep(1)
    print("FAIL",k,err);return []
if __name__=="__main__":
  for th,ty in [("transportation","segment"),("base","water"),("base","land_use"),("base","land"),("base","infrastructure"),("places","place"),("buildings","building")]:
    t0=time.time();ks=[k for k,_ in ls(f"release/2026-12-16.0/theme={th}/type={ty}/") if k.endswith("parquet")]
    with cf.ThreadPoolExecutor(12) as ex: r=[t for x in ex.map(one,ks) for t in x]
    if r:
        t=pa.concat_tables(r,promote_options="permissive");pq.write_table(t,ty+".parquet");n=len(t)
    else:n=0
    print(ty,len(ks),"files",n,round(time.time()-t0),"s",flush=True)
