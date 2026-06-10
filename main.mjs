export default function main() {
  const screen = document.getElementsByTagName("canvas")[0];
  const ctx = screen.getContext("2d");
  ctx.lineWidth   = 1;
  ctx.strokeStyle = '#f00';
  ctx.fillStyle   = '#e0f';

  ctx.fillRect(  10.5, 10.5, 20, 20 );
}

main();
