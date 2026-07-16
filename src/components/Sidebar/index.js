import React from 'react';
import { StateContainer, SegmentedControl, SidebarSection, WatchVariables } from '../';
import { copyOptions, runtimeOptions } from './constants';
import './styles.css';
import { Group, Panel, Separator } from 'react-resizable-panels';

export default function Sidebar(props) {
  const { appStore } = props;

  const toggleCopyMode = (value) => {
    appStore.toggleCopy(value);
  };

  const toggleRuntimeMode = (value) => {
    appStore.toggleImplicit(value);
  };

  return (
    <Panel defaultSize={'22.5%'} maxSize={'22.5%'} className="sidebar-container">
      <Group orientation="vertical">
        <SidebarSection icon="settings" title="Settings" section="settings-section">
          <SegmentedControl
            onChange={toggleCopyMode}
            options={copyOptions}
            value={appStore.state.copyStyle}
            title="Copy mode"
          />
          <SegmentedControl
            onChange={toggleRuntimeMode}
            options={runtimeOptions}
            value={appStore.state.implicitTimepoints}
            title="Timepoint creation"
          />
        </SidebarSection>

        <Separator className="separator disabled" />

        <SidebarSection icon="visibility" title="Watch variables" section="variables-section">
          <WatchVariables store={appStore} />
        </SidebarSection>

        <Separator className="separator" />

        <SidebarSection icon="build" title="State" section="state-section">
          <StateContainer appStore={appStore} />
        </SidebarSection>
      </Group>
    </Panel>
  );
}
