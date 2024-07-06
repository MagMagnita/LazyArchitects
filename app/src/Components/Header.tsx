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
      menuItems={
        <>
          <StandardListItem data-key='1'>Menu Item 1</StandardListItem>
          <StandardListItem data-key='2'>Menu Item 2</StandardListItem>
          <StandardListItem data-key='3'>Menu Item 3</StandardListItem>
        </>
      }
      notificationsCount='10'
      onCoPilotClick={function _a() {}}
      onLogoClick={function _a() {}}
      onMenuItemClick={function _a() {}}
      onNotificationsClick={function _a() {}}
      onProductSwitchClick={function _a() {}}
      onProfileClick={function _a() {}}
      onSearchButtonClick={function _a() {}}
      primaryTitle='Display diagrams'
      searchField={
        <Input icon={<Icon interactive name='search' />} showClearIcon />
      }
      showProductSwitch
    ></ShellBar>
  );
};

export default SAPHeader;
