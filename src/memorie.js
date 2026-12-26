// pe telefon, imaginea sau desenul nu se mai țin și în memorie după ce au ajuns pe placa video
export const uita=t=>{if(globalThis.USOR)t.onUpdate=()=>{t.onUpdate=null;const i=t.image;if(i?.getContext)i.width=i.height=1;else if(i?.data)i.data=null};return t};
