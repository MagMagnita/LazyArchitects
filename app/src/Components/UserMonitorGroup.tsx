import * as d3 from 'd3';
import folder from '../assets/svg/folder.svg';
import customer from '@ui5/webcomponents-icons/dist/v5/customer.svg';
import desktopMobile from '@ui5/webcomponents-icons/dist/v5/desktop-mobile.svg';
import './ApplicationDiagramComponent.css';

interface UserMonitorGroupProps {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  x: number;
  y: number;
}

export default function UserMonitorGroup({ svg, x, y }: UserMonitorGroupProps) {
  const group = svg.append('g').attr('transform', `translate(${x}, ${y})`);

  const nodes = [
    {
      id: 'user',
      name: 'End User',
      icon: customer,
      x: 40,
      y: 10,
    },
    {
      id: 'application client',
      name: 'Application Clients',
      icon: desktopMobile,
      x: 40,
      y: 170,
    },
  ];

  const links = [
    {
      from: 'user',
      to: 'application client',
    },
  ];

  // Defines arrow marker
  svg
    .append('defs')
    .append('marker')
    .attr('id', 'arrow')
    .attr('viewBox', '0 -5 10 10')
    .attr('refX', 5)
    .attr('refY', 0)
    .attr('markerWidth', 6)
    .attr('markerHeight', 6)
    .attr('orient', 'auto')
    .append('path')
    .attr('d', 'M0,-5L10,0L0,5')
    .attr('class', 'arrowHead');

  // Assuming `group` is your D3 selection for the group element
  // not sure if gouping is actually necessary here
  const nodeSelection = group
    .selectAll('image')
    .data(nodes)
    .enter()
    .append('g')
    .attr('transform', (d) => `translate(${d.x}, ${d.y})`);

  nodes.forEach((node) => {
    d3.xml(node.icon).then((xml) => {
      const importedNode = document.importNode(xml.documentElement, true);
      d3.select(importedNode)
        .selectAll('*')
        .each(function () {
          d3.select(this).attr('fill', '#475E75');
        });

      d3.select(importedNode)
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', 50)
        .attr('height', 50)
        .attr('class', 'icon-color');
      nodeSelection
        .filter((d) => d.id === node.id)
        .node()
        ?.appendChild(importedNode);
    });
  });
  // Appends the text
  nodeSelection
    .append('text')
    .attr('x', 25) // Center the text (assuming the width of the image is 50)
    .attr('y', 65) // Position the text below the image (adjust as needed)
    .attr('text-anchor', 'middle') // Center the text horizontally
    .text((d) => d.name);

  links.forEach((link) => {
    const fromNode = nodes.find((node) => node.id === link.from);
    const toNode = nodes.find((node) => node.id === link.to);

    // Checks if both nodes exist for some reason
    if (fromNode && toNode) {
      group
        .append('line')
        .attr('x1', fromNode.x + 25) // Adjusts link position (center of the icon)
        .attr('y1', fromNode.y + 75)
        .attr('x2', toNode.x + 25)
        .attr('y2', toNode.y - 10)
        .attr('stroke', 'black')
        .attr('stroke-width', 2)
        .attr('marker-end', 'url(#arrow)'); // Adds arrow marker at the end
    } else {
      console.warn('Link references non-existent node:', link);
    }
  });

  return null;
}
