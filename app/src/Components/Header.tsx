import React from 'react';
import {
  Icon,
  Input,
  ShellBar,
  ShellBarItem,
  StandardListItem,
} from '@ui5/webcomponents-react';
import Avatar from '@ui5/webcomponents/dist/Avatar';


const SAPHeader = () => {
  return (
   
    <ShellBar
      logo={ 
         
        <img
          alt='SAP Logo'
          src='https://sap.github.io/ui5-webcomponents/images/sap-logo-svg.svg'
        />
      }
      
      primaryTitle='Display diagrams'
      
    ></ShellBar>
  );
};

export default SAPHeader;
