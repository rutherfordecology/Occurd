/* Look & Listen bird library: every bird, its calls and photos.
   A set page lists which birds it shows, by id, in window.LL.birds. */
window.LL_BIRDS=[
 {id:'piwharauroa',c:'#5fd68f',m:'Pīpīwharauroa',e:'shining cuckoo',s:'Chrysococcyx lucidus',
  fact:'Pīpīwharauroa fly here from the islands north of New Zealand each spring. Hearing one is a sign that spring has arrived. They lay their eggs in riroriro nests.',
  photo:{src:'photos/piwharauroa.jpg',by:'Caiden',lic:'CC BY-NC',obs:247059436},
  calls:[
   {label:'Song: rising whistles',dur:10.46,rec:'XC855256',by:'David Boyle',where:'Chatham Island',listen:'Listen for: a whistle that slides upward on every note, repeated again and again.'},
   {label:'Song: falling notes',dur:7.5,rec:'XC855256',by:'David Boyle',where:'Chatham Island',listen:'Listen for: notes that drop down at the end of the song, often with a buzzy start.'}]},
 {id:'miromiro',c:'#ffd23f',m:'Miromiro',e:'tomtit',s:'Petroica macrocephala',
  fact:'Male miromiro in the North Island have white chests. In the South Island they are yellow. Scroll through the photos to see both.',
  photo:{src:'photos/miromiro.jpg',by:'Caiden',lic:'CC BY-NC',obs:224488795},
  calls:[
   {label:'Song: bouncy trill',dur:5.5,rec:'XC959461',by:'Meena Haribal',where:'Tihoi',listen:'Listen for: a fast, bouncy trill of short notes that hop up and down. There are two in this clip.'},
   {label:'Call: high "seet"',dur:4.0,rec:'XC198153',by:'Rob van Bemmelen',where:'Rakiura',listen:'Listen for: short, very high squeaks, much higher than the song.'}]},
 {id:'riroriro',c:'#ff7b7b',m:'Riroriro',e:'grey warbler',s:'Gerygone igata',
  fact:'Riroriro build a hanging, pear-shaped nest with a little side door. Pīpīwharauroa often sneak their eggs into it.',
  photo:{src:'photos/riroriro.jpg',by:'Ben Weatherley',lic:'CC BY-NC',obs:55255899},
  calls:[
   {label:'Song: wavering trill',dur:6.5,rec:'XC955590',by:'Ken George',where:'Maraetotara',listen:'Listen for: a long, wavering trill that slowly drifts down.'},
   {label:'Call: short trills',f:'riroriro-3',dur:7.0,rec:'XC404847',by:'Romuald Mikusek',where:'Karangarua',listen:'Listen for: short bursts of trill, all at about the same pitch, with gaps between.'}]},
 {id:'piwakawaka',c:'#ffb15c',m:'Pīwaiwaka',e:'fantail',s:'Rhipidura fuliginosa',
  fact:'Pīwaiwaka have many different names across Aotearoa. They often follow people along tracks, catching the insects that our footsteps stir up.',
  photo:{src:'photos/piwakawaka.jpg',by:'William Harland',lic:'CC BY',obs:356431359},
  calls:[
   {label:'Song: squeaky steps',dur:5.0,rec:'XC959695',by:'Meena Haribal',where:'Tongariro',listen:'Listen for: a run of very high, squeaky notes that slowly step down.'},
   {label:'Call: sharp "cheet"',dur:6.0,rec:'XC331535',by:'David Boyle',where:'Chatham Islands',listen:'Listen for: a sharp "cheet". It shows as a tall, thin stripe, because it has high and low parts all at once.'}]},
 {id:'karearea',c:'#ff7a45',m:'Kārearea',e:'New Zealand falcon',s:'Falco novaeseelandiae',
  fact:'Kārearea live only in New Zealand. They catch other birds in flight, and they will dive at people who come too close to their nest, calling "kek-kek-kek" as they go.',
  photo:{src:'photos/karearea.jpg',by:'Samuel Amaris',lic:'CC BY-NC',obs:207525593},
  calls:[
   {label:'Call: kek-kek-kek',dur:10.5,rec:'YouTube 8YDjRaFESOI',url:'https://www.youtube.com/watch?v=8YDjRaFESOI',by:'YouTube video "Kārearea calling"',where:'licence to be confirmed',nocredit:true,listen:'Listen for: bursts of loud, fast "kek-kek-kek". Each burst is a tall block made of many thin stripes, one for each kek.'}]},
 {id:'korimako',c:'#c9e34b',m:'Korimako',e:'bellbird',s:'Anthornis melanura',
  fact:'Korimako and tūī are cousins. Both are honeyeaters, with brush-tipped tongues for drinking nectar from flowers.',
  photo:{src:'photos/korimako.jpg',by:'Samuel Amaris',lic:'CC BY-NC',obs:230934845},
  calls:[
   {label:'Song: bell notes',dur:2.4,rec:'XC475984',by:'Guy Kirwan',where:'Tiritiri Matangi',listen:'Listen for: rich, ringing notes like bells. Each one shows as a smooth, bright line.'},
   {label:'Song: ringing run',dur:3.8,rec:'XC474021',by:'Guy Kirwan',where:'Pureora',listen:'Listen for: the same rich note rung again and again, each one dropping down at the end.'}]},
 {id:'tui',c:'#5ec8ff',m:'Tūī',e:'',s:'Prosthemadera novaeseelandiae',
  fact:'Tūī can make two sounds at once, one from each side of their voice box. Some of their notes are too high for people to hear, but they still show in the picture.',
  photo:{src:'photos/tui.jpg',by:'Caiden',lic:'CC BY-NC',obs:332956910},
  calls:[
   {label:'Song: clicks and notes',dur:7.1,rec:'XC562526',by:'Daniel Hinckley',where:'Tāwharanui',listen:'Listen for: clicks, wheezes and pure notes all mixed up. Tall stripes are clicks; flat lines are notes.'},
   {label:'Call: swoops and wheezes',f:'tui-3',dur:3.5,rec:'XC956546',by:'Meena Haribal',where:'Tāwharanui',listen:'Listen for: loud notes that swoop down, mixed with rough, wheezy bursts. The swoops are the bright curved lines.'}]},
 {id:'kotare',c:'#2fd3cf',m:'Kōtare',e:'sacred kingfisher',s:'Todiramphus sanctus',
  fact:'Kōtare sit very still on a perch, then swoop down to grab crabs, insects, worms or lizards.',
  photo:{src:'photos/kotare.jpg',by:'Ben Ackerley',lic:'CC BY-NC',obs:171692404},
  calls:[
   {label:'Call: kek-kek-kek',dur:7.7,rec:'XC207682',by:'Dan Lane',where:'Christchurch',listen:'Listen for: loud, sharp "kek-kek-kek" in short bursts.'},
   {label:'Call: harsh scree',f:'kotare-3',dur:6.4,rec:'XC293157',by:'Dan Lane',where:'Pureora',listen:'Listen for: loud, scratchy notes that slide downward.'}]},
 {id:'kereru',c:'#c19bff',m:'Kererū',e:'New Zealand pigeon',s:'Hemiphaga novaeseelandiae',
  fact:'Kererū are the only birds left in New Zealand big enough to swallow the largest native fruits, like taraire and karaka, so they plant those trees by spreading their seeds.',
  photo:{src:'photos/kereru.jpg',by:'Jon Sullivan',lic:'CC BY',obs:1000000},
  calls:[
   {label:'Wings: whoosh',dur:3.6,rec:'XC957391',by:'Meena Haribal',where:'Tiritiri Matangi',listen:'Listen for: the whoosh-whoosh of heavy wingbeats. Each beat is a tall, fuzzy stripe.'},
   {label:'Call: soft "kū"',f:'kereru-3',dur:4.8,rec:'XC957125',by:'Ken George',where:'Maraetotara',listen:'Listen for: a soft, low "kū". It sits right at the bottom of the picture because it is so low.'}]},
 {id:'popokotea',c:'#f3eedb',m:'Pōpokotea',e:'whitehead',s:'Mohoua albicilla',
  fact:'Pōpokotea live only in the North Island. They move through the treetops in noisy family groups, and koekoeā (long-tailed cuckoos) lay their eggs in their nests.',
  photo:{src:'photos/popokotea.jpg',by:'Alex Q Parker',lic:'CC BY-NC',obs:383894981},
  calls:[
   {label:'Song: trilling chatter',dur:5.7,rec:'XC348778',by:'Tony Fulford',where:'Pukeatua',listen:'Listen for: fast runs of sharp notes, like a tiny machine, with short gaps between.'},
   {label:'Call: zip calls',dur:4.7,rec:'XC475986',by:'Guy Kirwan',where:'Tiritiri Matangi',listen:'Listen for: loud "zip" notes that swoop down, given in quick bursts.'}]}
];
window.LL_EXTRA={"piwharauroa": [{"src": "photos/piwharauroa-2.jpg", "by": "Tom", "lic": "CC BY", "obs": 149451655}, {"src": "photos/piwharauroa-3.jpg", "by": "Caiden", "lic": "CC BY-NC", "obs": 294773859}, {"src": "photos/piwharauroa-4.jpg", "by": "Alan Bell", "lic": "CC BY", "obs": 261867617}], "miromiro": [{"src": "photos/miromiro-2.jpg", "by": "William Harland", "lic": "CC BY", "obs": 234480563}, {"src": "photos/miromiro-3.jpg", "by": "Camille", "lic": "CC BY-NC", "obs": 35055301}, {"src": "photos/miromiro-4.jpg", "by": "Neville Hudson", "lic": "CC BY-NC", "obs": 144304693}], "riroriro": [{"src": "photos/riroriro-2.jpg", "by": "Saryu Mae 前 朝琉", "lic": "CC BY", "obs": 251258746}, {"src": "photos/riroriro-3.jpg", "by": "Jacqui Geux", "lic": "CC BY", "obs": 19838797}, {"src": "photos/riroriro-4.jpg", "by": "Sam Moynan", "lic": "CC BY-NC", "obs": 342788211}], "piwakawaka": [{"src": "photos/piwakawaka-2.jpg", "by": "costerfamily", "lic": "CC BY-NC", "obs": 113627927}, {"src": "photos/piwakawaka-3.jpg", "by": "Jon Sullivan", "lic": "CC BY-NC", "obs": 271893135}], "karearea": [{"src": "photos/karearea-2.jpg", "by": "Sam Moynan", "lic": "CC BY-NC", "obs": 312621649}, {"src": "photos/karearea-3.jpg", "by": "Diana Stewart", "lic": "CC BY-NC", "obs": 120226022}, {"src": "photos/karearea-4.jpg", "by": "Noah Fenwick", "lic": "CC BY-NC", "obs": 161338617}], "korimako": [{"src": "photos/korimako-2.jpg", "by": "Alfie Benbow", "lic": "CC BY-NC", "obs": 230386105}, {"src": "photos/korimako-3.jpg", "by": "Gathadair", "lic": "CC BY-NC", "obs": 955774}], "tui": [{"src": "photos/tui-2.jpg", "by": "Jon Sullivan", "lic": "CC BY", "obs": 217856564}, {"src": "photos/tui-3.jpg", "by": "Saryu Mae 前 朝琉", "lic": "CC BY", "obs": 182288927}], "kotare": [{"src": "photos/kotare-2.jpg", "by": "Saryu Mae 前 朝琉", "lic": "CC BY", "obs": 259263405}, {"src": "photos/kotare-3.jpg", "by": "Alan Bell", "lic": "CC BY", "obs": 190970599}, {"src": "photos/kotare-4.jpg", "by": "Jacqui Geux", "lic": "CC BY", "obs": 28103314}], "kereru": [{"src": "photos/kereru-2.jpg", "by": "Saryu Mae 前 朝琉", "lic": "CC BY", "obs": 258457561}, {"src": "photos/kereru-3.jpg", "by": "Emma & Tom", "lic": "CC BY-NC", "obs": 45339972}, {"src": "photos/kereru-4.jpg", "by": "Tony Stoddard", "lic": "CC BY-NC", "obs": 17017128}], "popokotea": [{"src": "photos/popokotea-2.jpg", "by": "Oscar Thomas", "lic": "CC BY-NC", "obs": 288129791}, {"src": "photos/popokotea-3.jpg", "by": "Bridget Spencer", "lic": "CC BY-NC", "obs": 337483956}, {"src": "photos/popokotea-4.jpg", "by": "Michael Berardozzi", "lic": "CC BY", "obs": 189169649}]};
