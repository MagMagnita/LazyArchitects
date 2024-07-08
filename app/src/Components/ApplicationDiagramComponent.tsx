import * as d3 from 'd3';
import { useEffect, useRef, useState } from 'react';
import saplogo from '../assets/svg/sap_logo.svg';
import './ApplicationDiagramComponent.css';
import UserMonitorGroup from './UserMonitorGroup';
import folder from '../assets/svg/folder.svg';
import Container from './ContainerTest';
import Connector from './Connector';
import home from '@ui5/webcomponents-icons/dist/v5/home.svg';
import cloud from '@ui5/webcomponents-icons/dist/v5/cloud.svg';

export interface Node {
  id: string;
  name: string;
  icon: string;
  x: number;
  y: number;
  status?: string;
}

export interface Link {
  from: string;
  to: string;
  type?: string;
}

export interface DiagramProps {
  nodes: { [key: string]: Node[] };
  links: { [key: string]: Link[] };
  currentLevel: string;
}

export default function ApplicationDiagramComponent({
  nodes,
  links,
  currentLevel,
}: DiagramProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [level, setLevel] = useState('L0');

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous diagram

    const currentNodes = nodes[currentLevel];
    const currentLinks = links[currentLevel];

    UserMonitorGroup({ svg: svg as any, x: 10, y: 60 }); //this coponent contains the diagram elemts for end user and client services icon and link
    Container({
      svg: svg as any,
      x: 180,
      y: 50,
      width: 450,
      height: 500,
      title: 'BTP',
      icon: saplogo,
      givenClass: 'btpContainer',
    });
    Container({
      svg: svg as any,
      x: 210,
      y: 110,
      width: 390,
      height: 210,
      title: 'Subaccount',
      icon: null,
      givenClass: 'sub-container',
    });
    Container({
      svg: svg as any,
      x: 210,
      y: 340,
      width: 390,
      height: 180,
      title: 'SAP Cloud Identity Services',
      icon: null,
      givenClass: 'sub-container',
    });
    Container({
      svg: svg as any,
      x: 670,
      y: 50,
      width: 250,
      height: 80,
      title: 'On-Premise Solutions',
      icon: home,
      givenClass: 'sub-container',
    });
    Container({
      svg: svg as any,
      x: 670,
      y: 150,
      width: 250,
      height: 80,
      title: '3rd Party Applications',
      icon: cloud,
      givenClass: 'sub-container',
    });
    Container({
      svg: svg as any,
      x: 670,
      y: 250,
      width: 250,
      height: 80,
      title: 'SAP Cloud Solutions',
      icon: cloud,
      givenClass: 'sub-container',
    });
    // Draws the arrow head of the link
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

    // Draws connectors within the BTP container
    links[level].forEach((link) => {
      const fromService = nodes[level].find((s) => s.id === link.from);
      const toService = nodes[level].find((s) => s.id === link.to);

      Connector({
        svg: svg as any,
        x1: fromService!.x + 25,
        y1: fromService!.y + 25,
        x2: toService!.x - 5,
        y2: toService!.y + 25,
        annotation: null,
        type: null,
      });
    });

    Connector({
      svg: svg as any,
      x1: 115,
      y1: 150,
      x2: 220,
      y2: 245,
      annotation: 'Auth',
      type: null,
    });

    nodes[level].forEach((node) => {
      // Appends other services to the main canvas
      svg
        .append('image')
        .attr('xlink:href', node.icon)
        .attr('x', node.x)
        .attr('y', node.y)
        .attr('width', 50)
        .attr('height', 50)
        .attr('class', 'icon');

      svg
        .append('text')
        .attr('x', node.x - 10)
        .attr('y', node.y + 70)
        .attr('class', 'space')
        .text(node.name);
    });

    const legendList = d3.select('#legend-list');
    legendList.selectAll('*').remove();

    // Adds legend for services
    nodes[level].forEach((node) => {
      const listItem = legendList.append('li');
      listItem
        .append('image')
        .attr('xlink:href', node.icon)
        .attr('x', node.x)
        .attr('y', node.y)
        .attr('width', 50)
        .attr('height', 50)
        .attr('class', 'icon')
        .attr('width', 20)
        .attr('height', 20);
      listItem.append('span').text(` ${node.name} (Service)`);
    });

    // Adds legend for connectors
    const connectorLegendItem = legendList.append('li');
    connectorLegendItem
      .append('svg')
      .attr('width', 20)
      .attr('height', 20)
      .append('line')
      .attr('x1', 0)
      .attr('y1', 10)
      .attr('x2', 20)
      .attr('y2', 10)
      .attr('class', 'connector');

    connectorLegendItem.append('span').text(' Connection');
  }, [level, nodes, links]);

  return (
    <div>
      <svg ref={svgRef} width='1000' height='600'></svg>
    </div>
  );
}
