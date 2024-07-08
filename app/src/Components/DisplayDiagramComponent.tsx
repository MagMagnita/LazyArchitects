import React, { useEffect, useState } from 'react';
import '@ui5/webcomponents-icons/dist/customer';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import service1 from '../assets/svg/icons/10001-placeholder-icon-for-sap-btp-services_sd.svg';
import folder from '../assets/svg/folder.svg';

import {
  Button,
  Dialog,
  Grid,
  Select,
  Option,
  SideNavigation,
  SideNavigationItem,
} from '@ui5/webcomponents-react';
import './DisplayDiagramComponent.css';
import ApplicationDiagramComponent, {
  Node,
  Link,
} from './ApplicationDiagramComponent';
import '@ui5/webcomponents-icons/dist/customer';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Container from './ContainerTest';

const serverUrl = process.env.REACT_APP_SERVER_URL;

const nodes: { [key: string]: Node[] } = {
  L0: [
    {
      id: 'service1',
      name: 'Service 1',
      icon: service1,
      x: 230,
      y: 220,
    },
    {
      id: 'service2',
      name: 'Service 2',
      icon: service1,
      x: 380,
      y: 220,
    },
    {
      id: 'service3',
      name: 'Service 3',
      icon: service1,
      x: 340,
      y: 420,
    },
    {
      id: 'service4',
      name: 'Service 4',
      icon: service1,
      x: 530,
      y: 220,
    },
  ],
  L1: [
    {
      id: 'service1',
      name: 'Service 1',
      icon: service1,
      x: 130,
      y: 130,
    },
    {
      id: 'service2',
      name: 'Service 2',
      icon: service1,
      x: 300,
      y: 130,
    },
    {
      id: 'service3',
      name: 'Service 3',
      icon: service1,
      x: 130,
      y: 350,
    },
    {
      id: 'service4',
      name: 'Service 4',
      icon: service1,
      x: 500,
      y: 130,
    },
  ],
};

const links: { [key: string]: Link[] } = {
  L0: [
    {
      from: 'service1',
      to: 'service2',
    },
    {
      from: 'service2',
      to: 'service3',
    },
    {
      from: 'service2',
      to: 'service4',
    },
    {
      from: 'service4',
      to: 'service4',
    },
  ],
  L1: [
    {
      from: 'service4',
      to: 'service3',
    },
    {
      from: 'service1',
      to: 'service2',
    },
    {
      from: 'service2',
      to: 'service3',
    },
    {
      from: 'service2',
      to: 'service4',
    },
  ],
};

export default function DisplayDiagramComponent() {
  //   const [nodes, setNodes] = useState<ServiceNode[]>([]);
  //   const [links, setLinks] = useState<ServiceLink[]>([]);
  const [currentLevel, setCurrentLevel] = useState('L0');
  const [showLegend, setShowLegend] = useState(true); // or false based on your condition
  const [openDialog, setOpenDialog] = useState(false);
  const [fileType, setFileType] = useState('png');

  const handleLevelChange = (event: any) => {
    setCurrentLevel(event.detail.item.text);
  };

  const handleExport = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const handleFileTypeChange = (event: any) => {
    setFileType(event.detail.selectedOption.value);
  };

  const handleSave = () => {
    const diagramContainer = document.querySelector(
      '.diagramContainer'
    ) as HTMLElement;

    // Calculate the size of the diagram
    const diagramWidth = diagramContainer.scrollWidth;
    const diagramHeight = diagramContainer.scrollHeight;

    html2canvas(diagramContainer, {
      width: diagramWidth,
      height: diagramHeight,
      scale: 2, // Increase the scale for better resolution
    }).then((canvas) => {
      const dataUrl = canvas.toDataURL('image/png');
      if (fileType === 'png' || fileType === 'jpg') {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `diagram.${fileType}`;
        link.click();
      } else if (fileType === 'pdf') {
        const pdf = new jsPDF('l', 'pt', [diagramWidth, diagramHeight]);
        pdf.addImage(dataUrl, 'PNG', 0, 0, diagramWidth, diagramHeight);
        pdf.save('diagram.pdf');
      }
      setOpenDialog(false);
    });
  };

  return (
    <div className='diagramPage'>
      <Grid
        style={{
          display: 'flex',
          justifyContent: 'space-evenly',
          height: '70%',
          width: '100%',
        }}
      >
        <div className='diagramContainer'>
          <h3>Application Diagram</h3>
          <ApplicationDiagramComponent
            nodes={nodes}
            links={links}
            currentLevel={'L0'}
          />
        </div>
        <div className='sidebar'>
          <h3 style={{ margin: '20px 0' }}>Select Granularity Level</h3>
          <SideNavigation onSelectionChange={handleLevelChange}>
            <SideNavigationItem text='L0' />
            <SideNavigationItem text='L1' />
          </SideNavigation>
          <Button
            style={{ marginTop: 16, width: '100%' }}
            design='Emphasized'
            onClick={handleExport}
          >
            Export Diagram
          </Button>

          <Dialog
            open={openDialog}
            onAfterClose={handleDialogClose}
            headerText='Export Diagram'
          >
            <div style={{ padding: 16 }}>
              <Select valueState='None' onChange={handleFileTypeChange}>
                <Option value='png'>PNG</Option>
                <Option value='jpg'>JPG</Option>
                <Option value='pdf'>PDF</Option>
              </Select>
              <div
                style={{
                  marginTop: 16,
                  display: 'flex',
                  justifyContent: 'space-evenly',
                }}
              >
                <Button design='Emphasized' onClick={handleSave}>
                  Save
                </Button>
                <Button design='Transparent' onClick={handleDialogClose}>
                  Cancel
                </Button>
              </div>
            </div>
          </Dialog>
        </div>
      </Grid>
      <div className='lowerBar'>
        {currentLevel !== 'L0' && (
          <div className='legend'>
            <h3 className='legendTitle'>Legend</h3>
            <div className='legendInside'>
              <ul>
                {nodes[currentLevel].map((node) => (
                  <li key={node.id}>
                    <img src={node.icon} width={20} height={20} />
                    <span> {node.name}</span>
                  </li>
                ))}
                <li>
                  <svg width={20} height={20}>
                    <line
                      x1={0}
                      y1={10}
                      x2={20}
                      y2={10}
                      stroke='#000'
                      strokeWidth={2}
                    />
                  </svg>
                  <span> Connection</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
