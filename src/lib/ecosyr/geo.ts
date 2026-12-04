// Client-safe regional locations (coordinates from OpenStreetMap settlement centres).
export const places:{key:string;names:string[];lat:number;lng:number}[]=[
 {key:'Kyzylorda',names:['kyzylorda','qyzylorda','қызылорда','кызылорда','қызылордада','кызылорде'],lat:44.8488,lng:65.4823},
 {key:'Aral',names:['aral','арал','аралда','аральск','аральске'],lat:46.7967,lng:61.6669},
 {key:'Kazaly',names:['kazaly','қазалы','казалы','казалинск'],lat:45.7628,lng:62.1075},
 {key:'Karmakshy',names:['karmakshy','жосалы','zhosaly','кармакши','қармақшы'],lat:45.4917,lng:64.0739},
 {key:'Zhalagash',names:['zhalagash','жалағаш','жалагаш'],lat:45.0839,lng:64.6744},
 {key:'Syrdariya',names:['syrdarya','syrdariya','сырдария','тереңөзек','теренозек'],lat:44.9675,lng:65.0578},
 {key:'Shieli',names:['shieli','шиелі','шиели'],lat:44.1667,lng:66.75},
 {key:'Zhanakorgan',names:['zhanakorgan','жаңақорған','жанакорган'],lat:43.9097,lng:67.2453},
 {key:'Baikonur',names:['baikonur','байқоңыр','байконур'],lat:45.6167,lng:63.3167},
];
export const placeByKey=(k:string)=>places.find(p=>p.key===k);
export function findPlace(text:string){const t=text.toLowerCase();return places.find(p=>p.names.some(n=>t.includes(n.slice(0,Math.max(4,n.length-2)))));}
