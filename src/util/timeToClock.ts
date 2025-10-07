const timeToClock = (time : number) : string => {

  const mins = Math.floor(time / 60 / 60);
  const segs = Math.floor((time - (mins * 60 * 60)) / 60);
  const decSegs = time % 60;

  const minsString = mins.toString().padStart(2,'0');
  const segsString = segs.toString().padStart(2,'0');
  const decSegsString = decSegs.toString().padStart(2,'0');

  return `${minsString}:${segsString}.${decSegsString}`;
}


export default timeToClock;