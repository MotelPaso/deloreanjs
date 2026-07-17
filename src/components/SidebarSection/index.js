import React, { useState, useCallback, useEffect } from 'react';
import SimpleBar from 'simplebar-react';
import './styles.css';
import { Panel, usePanelRef } from 'react-resizable-panels';

export default function SidebarSection(props) {
  const { title, icon, section } = props;
  const [hide, setHide] = useState(false);

  const panel = usePanelRef();
  const toggleHide = useCallback(() => setHide(!hide), [hide]);

  useEffect(() => {
    const handle = panel.current;
    if (!handle) {
      return;
    }
    if (hide) {
      handle.collapse();
    } else {
      handle.expand();
    }
  }, [hide]);

  return (
    <Panel
      panelRef={panel}
      collapsible={true}
      minSize={section === 'settings-section' ? '209px' : '53px'}
      maxSize={section === 'settings-section' ? '206px' : undefined}
      collapsedSize={'53px'}
      defaultSize={section !== 'settings-section' ? '140px' : '206px'}
      className={section}>
      <div className="sidebar-section-container">
        <div className="flex-row flex-jc" style={{ padding: '1em 1em 0' }}>
          <div className="flex-row">
            <span className="material-icons sidebar-section-icon">{icon}</span>
            <h5 className="sidebar-section-title">{title}</h5>
          </div>
          <span
            className="material-icons sidebar-expand-button button"
            onClick={toggleHide}
            style={{ transform: hide ? 'rotate(180deg)' : 'none' }}>
            expand_less
          </span>
        </div>
        <SimpleBar style={{ maxHeight: '15em' }}>
          <div style={{ padding: '0em 1em 1em' }}>{!hide && props.children}</div>
        </SimpleBar>
      </div>
    </Panel>
  );
}
