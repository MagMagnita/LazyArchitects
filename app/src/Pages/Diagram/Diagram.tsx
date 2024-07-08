import { Icon, Title } from '@ui5/webcomponents-react';
import { AppDetailsData } from './DiagramPage';
import { ReactComponent as PlaceholderService } from '../../assets/svg/icons/10001-placeholder-icon-for-sap-btp-services_sd.svg'
import { ReactComponent as SapLogo } from '../../assets/svg/sap_logo.svg'
import "@ui5/webcomponents-icons/dist/customer.js"
import "@ui5/webcomponents-icons/dist/responsive.js"
import "@ui5/webcomponents-icons/dist/arrow-bottom.js"
import "@ui5/webcomponents-icons/dist/arrow-right.js"

interface DiagramProps {
    appDetailsData : AppDetailsData;
}

export default function Diagram({appDetailsData} : DiagramProps) {
    return (
        <>
        <div style={{border: '2px solid #ccc', borderRadius: "25px", marginTop: "25px", marginBottom: "25px", padding: "25px", flexGrow: "2"}}>
            <div style={{display: "flex", justifyContent: "flex-start", paddingBottom: "15px"}}>
                <Title level='H3'>Diagram</Title>
            </div>
            <div id="diagram" style={{display: "flex", justifyContent: "space-evenly"}}>
                    <div style={{display: "flex", flexDirection: "column", alignItems: "center", alignSelf: "flex-start", paddingRight: "20px"}}>

                        <Icon name='customer' style={{width: "40px", height: "40px", padding: "20px"}}/>
                        <Title level='H5'>End User</Title>

                        <Icon name='arrow-bottom' style={{width: "20px", height: "20px", paddingTop: "20px"}}/>

                        <Icon name='responsive' style={{width: "40px", height: "40px", padding: "20px"}}/>
                        <Title level='H5'>Application Clients</Title>
                    </div>
                <div id="btp" style={{border: '2px solid #0070F2', borderRadius: "15px", backgroundColor: "#EBF8FF", padding: "25px", paddingTop: "15px"}}>
                <div style={{display: "flex", justifyContent: "flex-start"}}>
                    <SapLogo width={50} height={50}/>
                    <Title level='H5' style={{paddingTop: "15px", paddingLeft: "5px"}}>BTP</Title>
                </div>
                    <div id="subaccount" style={{border: '2px solid #0070F2', borderRadius: "15px", backgroundColor: "#FFFFFF", marginTop: "5px"}}>
                        <div style={{display: "flex", justifyContent: "flex-start", padding: "15px"}}><Title level='H5'>Sub Account</Title></div>
                        {appDetailsData.services.length > 0 ? (
                            <div id='services row' style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly", padding: "15px", flexWrap: appDetailsData.services.length > 3 ? 'wrap' : 'nowrap'}}>
                                {appDetailsData.services.map(service => (
                                    <div id={service.ID} style={{padding: "10px", width: "100px"}}>
                                        <PlaceholderService width={50} height={50}/>
                                        {service.serviceName === undefined ? 
                                        (<div style={{ padding: "10px"}}>undefined</div>) : 
                                        (<div style={{ padding: "10px"}}>{service.serviceName.split('-')[2] + ' service'}</div>)}
                                    </div>
                                ))}
                            </div>
                        ): (
                            <div>
                                <span>No Services</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}