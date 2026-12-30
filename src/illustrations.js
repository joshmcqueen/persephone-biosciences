// The simplified figure preserves a subset of connections on slide 6.
// Solid edges join positively associated nodes, dashed ones negative pairs.
const nodes=[
  [289,46,'B. infantis','microbe'],[408,166,'B. longum','microbe'],[166,166,'B. breve','microbe'],
  [70,63,'Thiamine','metabolite'],[508,63,'Indole-3-lactate','metabolite'],[289,242,'C. perfringens','other']
]
const edges=[[0,1],[0,2],[1,2],[0,3],[2,3],[1,3],[0,4],[1,4],[2,4],[1,5],[2,5]]
export function strainNetwork(){
 const lines=edges.map(([a,b])=>{
   const [ax,ay]=nodes[a], [bx,by]=nodes[b]
   return `<path data-edge="${a}${b}" class="${b===5?'negative':''}" d="M${ax} ${ay} Q${(ax+bx)/2} ${(ay+by)/2+(a===0?30:-32)} ${bx} ${by}"/>`
 }).join('')
 const circles=nodes.map(([x,y,name,kind],i)=>{
   const r=i<3?18:9
   const offset=i===0||i===3||i===4?-27:37
   return `<g class="net-${kind}" data-node="${i}" transform="translate(${x} ${y})">
   <circle class="ripple" r="27" fill="none"/><circle r="${r}" stroke="#fff8ee" stroke-width="3"/>
   <text y="${offset}" text-anchor="middle">${name}</text></g>`
 }).join('')
 return `<svg viewBox="-12 -4 604 297" role="img" aria-label="Selected associations between three bacterial groups, two metabolites and C. perfringens from Persephone’s network."><g class="edges">${lines}</g>${circles}</svg>`
}
export function selectNetwork(el,index){
 el.querySelectorAll('[data-edge]').forEach(line=>line.classList.toggle('lit',line.dataset.edge.includes(index)))
 el.querySelectorAll('[data-node]').forEach(node=>node.classList.toggle('lit',+node.dataset.node===index))
}
