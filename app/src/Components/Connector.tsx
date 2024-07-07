import * as d3 from 'd3';
import saplogo from '../assets/svg/sap_logo.svg';
import './ApplicationDiagramComponent.css';

interface ConnectorProps {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  annotation: string | null;
  type: string | null;
}

export default function Connector({
  svg,
  x1,
  x2,
  y1,
  y2,
  annotation,
  type,
}: ConnectorProps) {
  // Calculate intermediate points
  const isHorizontal = x1 === x2;
  const isVertical = y1 === y2;

  if (!isHorizontal || !isVertical) {
    const midX = x1;
    const midY = y2;

    // Draw first segment
    svg
      .append('line')
      .attr('x1', x1)
      .attr('y1', y1)
      .attr('x2', midX)
      .attr('y2', midY)
      .attr('stroke', 'black')
      .attr('stroke-width', 2);

    // Draw second segment
    svg
      .append('line')
      .attr('x1', midX)
      .attr('y1', midY)
      .attr('x2', x2)
      .attr('y2', y2)
      .attr('stroke', 'black')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrow)'); // Add arrow marker at the end
  } else {
    svg
      .append('line')
      .attr('x1', x1)
      .attr('y1', y1)
      .attr('x2', x2)
      .attr('y2', y2)
      .attr('stroke', 'black')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrow)'); // Add arrow marker at the end
  }

  // Append annotation text if provided
  if (annotation) {
    svg
      .append('text')
      .attr('x', (x1 + x2) / 2.5)
      .attr('y', (y1 + y2) / 2)
      .attr('class', 'space')
      .text(annotation);
  }

  return null;
}
