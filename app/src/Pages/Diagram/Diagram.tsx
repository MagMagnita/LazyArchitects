import {
  Button,
  Card,
  CardHeader,
  Icon,
  Label,
  Popover,
  Title,
} from "@ui5/webcomponents-react";
import { AppDetailsData } from "./DiagramPage";
import { ReactComponent as PlaceholderService } from "../../assets/svg/icons/10001-placeholder-icon-for-sap-btp-services_sd.svg";
import { ReactComponent as SapLogo } from "../../assets/svg/sap_logo.svg";
import "@ui5/webcomponents-icons/dist/customer.js";
import "@ui5/webcomponents-icons/dist/responsive.js";
import "@ui5/webcomponents-icons/dist/arrow-bottom.js";
import "@ui5/webcomponents-icons/dist/arrow-right.js";
import { textAlign } from "html2canvas/dist/types/css/property-descriptors/text-align";
import { useDiagram } from "./DiagramContext";
import { useRef } from "react";
import DisplayAppDetails from "./DisplayAppDetails";

interface DiagramProps {
  appDetailsData: AppDetailsData;
}

export default function Diagram({ appDetailsData }: DiagramProps) {
  const diagramRef = useDiagram();
  const popoverRef = useRef(null);

  const handleButtonClick = () => {
    if (popoverRef.current) {
      const button = document.getElementById("openPopoverBtn");
      if (button) {
        // Use the native element method
        (popoverRef.current as any).showAt(button);
      }
    }
  };
  return (
    <>
      <Card
        header={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <CardHeader
              titleText={appDetailsData.name}
              subtitleText={appDetailsData.state}
            />
            <Button id="openPopoverBtn" onClick={handleButtonClick}>
              Application Details
            </Button>
          </div>
        }
      >
        <Popover
          ref={popoverRef}
          className="footerPartNoPadding"
          headerText={`Application details for ${appDetailsData.name}`}
          horizontalAlign="Center"
          opener="openPopoverBtn"
          placementType="Right"
          verticalAlign="Center"
        >
          <DisplayAppDetails appDetailsData={appDetailsData} />
        </Popover>
        <div
          ref={diagramRef}
          style={{
            borderRadius: "25px",
            marginTop: "25px",
            marginBottom: "25px",
            padding: "25px",
            //   flexGrow: '3',
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              paddingBottom: "15px",
            }}
          ></div>
          <div
            id="diagram"
            style={{ display: "flex", justifyContent: "space-evenly" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                alignSelf: "flex-start",
                paddingRight: "20px",
              }}
            >
              <Icon
                name="customer"
                style={{ width: "40px", height: "40px", padding: "20px" }}
              />
              <Title level="H5">End User</Title>

              <Icon
                name="arrow-bottom"
                style={{ width: "20px", height: "20px", paddingTop: "20px" }}
              />

              <Icon
                name="responsive"
                style={{ width: "40px", height: "40px", padding: "20px" }}
              />
              <Title level="H5">Application Clients</Title>
            </div>
            <div
              id="btp"
              style={{
                border: "2px solid #0070F2",
                borderRadius: "15px",
                backgroundColor: "#EBF8FF",
                padding: "25px",
                paddingTop: "15px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <SapLogo width={50} height={50} />
                <Title
                  level="H5"
                  style={{ paddingTop: "15px", paddingLeft: "5px" }}
                >
                  BTP
                </Title>
              </div>
              <div
                id="subaccount"
                style={{
                  border: "2px solid #0070F2",
                  borderRadius: "15px",
                  backgroundColor: "#FFFFFF",
                  marginTop: "5px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    padding: "15px",
                  }}
                >
                  <Title level="H5">Sub Account</Title>
                </div>
                {appDetailsData.services.length > 0 ? (
                  <div
                    id="services row"
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-evenly",
                      padding: "15px",
                      flexWrap:
                        appDetailsData.services.length > 3 ? "wrap" : "nowrap",
                    }}
                  >
                    {appDetailsData.services.map((service) => (
                      <div
                        id={service.ID}
                        style={{ padding: "10px", width: "100px" }}
                      >
                        <PlaceholderService width={50} height={50} />
                        {service.serviceName === undefined ? (
                          <div style={{ padding: "10px" }}>undefined</div>
                        ) : (
                          <div style={{ padding: "10px" }}>
                            {service.serviceName.split("-")[2] + " service"}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <span>No Services</span>
                  </div>
                )}
              </div>
            </div>
            <div
              id="otherPartied"
              style={{
                marginLeft: "10px",
              }}
            >
              <div
                id="subaccount"
                style={{
                  border: "2px solid #0070F2",
                  borderRadius: "15px",
                  backgroundColor: "#FFFFFF",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    padding: "15px",
                  }}
                >
                  <Title
                    level="H5"
                    style={{
                      textAlign: "left",
                    }}
                  >
                    SAP S/4HANA <br />
                    On-Premise Solutions
                  </Title>
                </div>
              </div>
              <div
                id="subaccount"
                style={{
                  border: "2px solid #0070F2",
                  borderRadius: "15px",
                  backgroundColor: "#FFFFFF",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    padding: "15px",
                  }}
                >
                  <Title level="H5">3rd Party Applications</Title>
                </div>
              </div>
              <div
                id="subaccount"
                style={{
                  border: "2px solid #0070F2",
                  borderRadius: "15px",
                  backgroundColor: "#FFFFFF",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    padding: "15px",
                  }}
                >
                  <Title level="H5">SAP Cloud Solutions</Title>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
