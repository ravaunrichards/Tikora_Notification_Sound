import catalog from '../catalog/catalog.json' with { type: 'json' };
export const notificationSounds=catalog.items;
export function filterNotifications({query='',category='All',favorites=[],favoriteOnly=false}={}){const q=query.trim().toLowerCase();return notificationSounds.filter(x=>(!q||(x.name+' '+x.category+' '+x.id).toLowerCase().includes(q))&&(category==='All'||x.category===category)&&(!favoriteOnly||favorites.includes(x.id)))}
