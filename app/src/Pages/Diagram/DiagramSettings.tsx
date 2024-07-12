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

interface DiagramSettingsProps {
  onDetailLevelChange: (level: 'L0' | 'L1' | 'L2') => void;
  currentDetailLevel: 'L0' | 'L1' | 'L2';
}

export default function DiagramSettings({
  onDetailLevelChange,
  currentDetailLevel,
}: DiagramSettingsProps) {
  const [openDialog, setOpenDialog] = useState(false);
  const [fileType, setFileType] = useState('png');
  const diagramRef = useDiagram();

  const handleLevelChange = (event: any) => {
    const selectedLevel = event.detail.item.text as 'L0' | 'L1' | 'L2';
    onDetailLevelChange(selectedLevel);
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
        const dataUrl = canvas.toDataURL(`image/${fileType}`);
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

  const handleShare = () => {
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
        const base64Image = dataUrl.split(',')[1];
        const email = 'recipient@example.com';
        const subject = 'Shared Diagram';
        const body = `Please find the attached diagram:<br><br><img src="data:image/png;base64,${base64Image}">`;

        const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
      });
    }
  };

  return (
    <>
      <Card style={{ height: '100%' }} header={<CardHeader />}>
        <div style={{ margin: '25px', padding: '25px', borderRadius: '25px' }}>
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
                style={{
                  width: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                className='sidebar'
                onSelectionChange={handleLevelChange}
              >
                <SideNavigationItem
                  text='L0'
                  selected={currentDetailLevel === 'L0'}
                />
                <SideNavigationItem
                  text='L1'
                  selected={currentDetailLevel === 'L1'}
                />
                <SideNavigationItem
                  text='L2'
                  selected={currentDetailLevel === 'L2'}
                />
              </SideNavigation>

              <Button
                design='Emphasized'
                onClick={handleExport}
                style={{ margin: '20px 0' }}
              >
                Export Diagram
              </Button>
              <Button
                design='Emphasized'
                onClick={handleShare}
                style={{ margin: '5px 0' }}
              >
                Share Diagram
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
