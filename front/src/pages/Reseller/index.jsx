import React from 'react';
import { i18n } from '../../i18n/i18n';
import '../../helpers/tabs.css';
import { ResellerBanks } from './ResellerBanks';
import { ResellerAdmins } from './ResellerAdmins';
import { LicenceTable } from '../../helpers/LicenceTable';
import { Other } from '../Other';

// Props setIsLoading, updateMenuBanks, isSuperadmin
class Reseller extends React.Component {
  state = {
    activeTab: 'banks', // 'banks', 'admins', 'licences', 'other'
  };
  setActiveTab = (tabName) => {
    this.setState({ activeTab: tabName });
  };
  render() {
    const { activeTab } = this.state;
    return (
      <div className="page">
        <div className="tabs-navigation">
          <button
            className={`tab-button large ${activeTab === 'banks' ? 'active' : ''}`}
            onClick={() => this.setActiveTab('banks')}
          >
            {i18n.t('sasettings_banks')}
          </button>
          <button
            className={`tab-button large ${activeTab === 'admins' ? 'active' : ''}`}
            onClick={() => this.setActiveTab('admins')}
          >
            {i18n.t('sasettings_superadmins')}
          </button>
          <button
            className={`tab-button large ${activeTab === 'licences' ? 'active' : ''}`}
            onClick={() => this.setActiveTab('licences')}
          >
            {i18n.t('menu_licences')}
          </button>
          <button
            className={`tab-button large ${activeTab === 'other' ? 'active' : ''}`}
            onClick={() => this.setActiveTab('other')}
          >
            {i18n.t('menu_other')}
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'banks' && (
            <ResellerBanks
              setIsLoading={this.props.setIsLoading}
              banks={this.props.banks}
              resellerId={this.props.resellerId}
              fetchBanks={this.props.refetchBanks}
              isSuperadmin={this.props.isSuperadmin}
            />
          )}

          {activeTab === 'admins' && (
            <ResellerAdmins
              setIsLoading={this.props.setIsLoading}
              resellerId={this.props.resellerId}
            />
          )}
          {activeTab === 'licences' && <LicenceTable />}
          {activeTab === 'other' && (
            <Other setIsLoading={this.props.setIsLoading} isSuperadminPage={false} embedded />
          )}
        </div>
      </div>
    );
  }
}

export { Reseller };
