const world = (() => {
  const canvas = document.getElementById('store');
  const ctx = canvas.getContext('2d');
  const player = {x:93,y:173, facing:1};
  const guest = {x:344,y:156,type:0,shown:false,leaving:false};
  const barriers = [[72,112,53,28],[145,88,47,28],[208,88,47,28],[145,133,47,28],[208,133,47,28],[55,57,54,21],[261,48,54,21]];
  const guestColors = ['#7f9da4','#d28e8a','#d6b06f','#8e9fbf','#67c3a5'];
  let dawn = false;
  let open = false;
  let marker = null;
  let previous = 0;
  let step = 0;

  function rect(color,x,y,w,h) {
    ctx.fillStyle=color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  }

  function shelf(x,y,w,h,variant) {
    rect('#263339',x+3,y+4,w,h);
    rect('#345454',x,y,w,h);
    rect('#54746c',x,y,w,5);
    for (let row=0;row<2;row++) {
      rect('#1c3133',x+3,y+6+row*9,w-6,7);
      for(let i=0;i<Math.floor((w-6)/5);i++) {
        const color=['#cfa970','#bc7367','#7fb3a2','#8995b0','#c9c4a5'][(i*3+row+variant)%5];
        rect(color,x+4+i*5,y+7+row*9,3,5);
      }
    }
    rect('#213b3e',x,y+h-4,w,4);
  }

  function person(x,y,color,face,walking,phase) {
    const stride=walking&&Math.floor(phase/100)%2 ? 2 : 0;
    rect('#233237',x-7,y-2,15,4);
    rect('#192a31',x-5,y-5+stride,4,5);
    rect('#192a31',x+1,y-5-stride,4,5);
    rect('#182a2e',x-7,y-15,14,10);
    rect(color,x-5,y-15,10,9);
    rect('#e8bd98',x-4,y-23,8,8);
    rect('#293539',x-5,y-24,10,4);
    rect('#263338',x+face*2,y-20,1,2);
    rect('#e7d6ad',x+face*2,y-13,2,2);
  }

  function render(timestamp) {
    rect(dawn?'#9c6b62':'#101d2c',0,0,384,240);
    rect(dawn?'#ae8273':'#253944',0,177,384,63);
    for(let i=0;i<15;i++) rect(dawn?'#d3a480':'#354e59',i*29,216,12,2);
    rect('#17282e',37,32,296,164);
    rect('#43625e',41,36,288,154);
    for(let x=45;x<325;x+=14) for(let y=73;y<187;y+=14) {
      rect((x+y)%4?'#577772':'#5c7973',x,y,13,13);
    }
    rect('#244044',42,38,286,34);
    rect('#76b4a3',42,38,286,3);
    rect('#d3ebd0',113,43,41,3);
    rect('#d3ebd0',220,43,41,3);
    rect('#122a34',184,45,19,14);
    rect('#d3eed5',189,48,9,8);
    rect('#365759',193,50,1,4);
    rect('#365759',193,53,3,1);
    barriers.forEach(([x,y,w,h],i) => {if(i!==0) shelf(x,y,w,h,i);});
    rect('#324146',70,112,57,29);
    rect('#ab9377',70,112,57,18);
    rect('#c7ae8c',70,112,57,3);
    rect('#202d32',77,115,13,8);
    rect('#7ab5a4',80,116,7,3);
    rect('#e7d3a4',101,116,11,8);
    rect('#a1765b',106,116,1,8);
    rect('#1b343c',329,40,6,102);
    rect('#1b343c',329,169,6,23);
    rect(open?'#e3a97b':'#8dc4ae',329,142,5,27);
    rect('#203943',42,187,287,7);
    for(let x=48;x<322;x+=31) rect(dawn?'#fbc697':'#71a9a7',x,188,27,3);
    if (!dawn) {
      for(let i=0;i<85;i++) {
        const y=(i*41+timestamp*.09)%240;
        const x=(i*67+Math.floor(y/4))%384;
        if (x<36||x>336||y>196||y<31) rect('#657b8b',x,y,1,5);
      }
    } else if(open) {
      const x=390-((timestamp*.055)%480);
      rect('#d9ac71',x,204,54,18);
      rect('#61787b',x+4,207,46,6);
      rect('#31474d',x+5,219,8,5);
      rect('#31474d',x+41,219,8,5);
    }
    const actors=[{...player,color:'#67c3a5',walking:step>0}];
    if(guest.shown) actors.push({...guest,color:guestColors[guest.type],facing:-1,walking:guest.leaving||guest.x>278});
    actors.sort((a,b)=>a.y-b.y).forEach(actor=>person(actor.x,actor.y,actor.color,actor.facing,actor.walking,timestamp));
    if(marker) {
      const y=marker.y-32+Math.round(Math.sin(timestamp/220)*2);
      rect('#1b302d',marker.x-4,y-4,9,9);
      rect('#f6df97',marker.x-2,y-2,5,5);
      rect('#fff6c2',marker.x-1,y-1,3,3);
    }
  }

  function move(dx,dy) {
    const blocked=(x,y)=>barriers.some(([left,top,w,h])=>x>left-4&&x<left+w+4&&y>top-3&&y<top+h+3);
    const canMove=(x,y)=>((x>=48&&x<=324&&y>=75&&y<=181)||(open&&x>=320&&x<=375&&y>=147&&y<=165))&&!blocked(x,y);
    if(dx) player.facing=Math.sign(dx);
    if(canMove(player.x+dx,player.y)) player.x+=dx;
    if(canMove(player.x,player.y+dy)) player.y+=dy;
    step=dx||dy?1:0;
  }

  function animate(timestamp) {
    const elapsed=previous?Math.min(timestamp-previous,32):0;
    previous=timestamp;
    if(guest.shown) {
      if(guest.leaving) {
        guest.x+=elapsed*.095;
        if(guest.x>=363) guest.shown=false;
      } else {
        guest.x=Math.max(278,guest.x-elapsed*.095);
      }
    }
    render(timestamp);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
  return {
    player,guest,move,
    point(target){marker=target;},
    arrive(index){Object.assign(guest,{x:345,y:156,type:index,shown:true,leaving:false});},
    leave(){guest.leaving=true;},
    lighting(value){dawn=value;},
    unlock(){open=true;},
    reset(){Object.assign(player,{x:93,y:173,facing:1});guest.shown=false;dawn=false;open=false;marker=null;step=0;},
    outside(){Object.assign(player,{x:352,y:156});guest.shown=false;}
  };
})();
