import * as d3 from 'd3';
import saplogo from '../assets/svg/sap_logo.svg';
import './ApplicationDiagramComponent.css';

interface ContainerProps {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  icon: string | null;
}

export default function Container({
  svg,
  x,
  y,
  width,
  height,
  title,
  icon,
}: ContainerProps) {
  const container = svg
    .append('g')
    .attr('transform', (d) => `translate(${x}, ${y})`);

  container
    .append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', width)
    .attr('height', height)
    .attr('rx', 15)
    .attr('ry', 15)
    .attr('class', 'btpContainer');

  container
    .append('image')
    .attr('xlink:href', icon)
    .attr('x', 20)
    .attr('y', 10)
    .attr('width', 35)
    .attr('height', 35);

  container
    .append('text')
    .attr('x', 60)
    .attr('y', 35)
    .attr('class', 'space')
    .text(title);

  return null;
}

// const text3 = cloudContainer
//   .append('text')
//   .attr('x', 60)
//   .attr('y', 35)
//   .attr('class', 'space');

// const lines3 = ['SAP Cloud', 'Solutions'];

// lines3.forEach((line, i) => {
//   text3
//     .append('tspan')
//     .attr('x', 60) // Same x coordinate for each line
//     .attr('dy', i === 0 ? 0 : '1.2em') // Position subsequent lines
//     .text(line);
// });
