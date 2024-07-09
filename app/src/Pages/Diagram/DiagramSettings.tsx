import { useState } from 'react';
import {
  Button,
  Dialog,
  Select,
  Title,
  Option,
  SideNavigation,
  SideNavigationItem,
  CardHeader,
  Card,
} from '@ui5/webcomponents-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useDiagram } from './DiagramContext';
import '../../Components/DisplayDiagramComponent.css';

export default function DiagramSettings() {
  const [currentLevel, setCurrentLevel] = useState('L0');
  const [openDialog, setOpenDialog] = useState(false);
  const [fileType, setFileType] = useState('png');
  const diagramRef = useDiagram();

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
    if (diagramRef) {
      if (!diagramRef.current) return;

      const diagramContainer = diagramRef.current;

      const diagramWidth = diagramContainer.scrollWidth;
      const diagramHeight = diagramContainer.scrollHeight;

      html2canvas(diagramContainer, {
        width: diagramWidth,
        height: diagramHeight,
        scale: 2,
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
    }
  };

  return (
    <>
    <Card
        header={
          <CardHeader
           
          />
        }
      >
      <div
        style={{
          
          margin: '25px',
          padding: '25px',
          borderRadius: '25px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            paddingBottom: '10px',
          }}
        >
          <Title level='H3'>Settings</Title>
          <div
            style={{
              width: 'inherit',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <h4 style={{ margin: '20px 0' }}>Select Granularity Level</h4>
            <SideNavigation
              className='sidebar'
              onSelectionChange={handleLevelChange}
            >
              <SideNavigationItem text='L0' />
              <SideNavigationItem text='L1' />
            </SideNavigation>

            <Button
              design='Emphasized'
              onClick={handleExport}
              style={{ margin: '20px 0' }}
            >
              Export Diagram
            </Button>

            <Dialog
              open={openDialog}
              onAfterClose={handleDialogClose}
              headerText='Export Diagram'
            >
              <div style={{ padding: '16px' }}>
                <Select valueState='None' onChange={handleFileTypeChange}>
                  <Option value='png'>PNG</Option>
                  <Option value='jpg'>JPG</Option>
                  <Option value='pdf'>PDF</Option>
                </Select>
                <div style={{ marginTop: '16px' }}>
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
        </div>
      </div>
      </Card>
    </>
  );
}
