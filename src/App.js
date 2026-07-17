import React, { Component, createRef } from 'react';
import { Console, TimelineViewer, Header, EditorBar, Sidebar, FAB } from './components';
import SimpleBar from 'simplebar-react';
import './App.css';

import intro from './introduction';
import { attachKeyboardShortcuts } from './utils/keyboardShortcuts';
import { Group, Panel, Separator } from 'react-resizable-panels';

global.delorean = require('./core/delorean.js');
const runtimeService = require('./core/runtime-service');

class App extends Component {
  constructor(props) {
    super(props);
    this.consoleFeed = createRef();
    this.detachKeyboardShortcuts = null;
  }

  componentDidMount() {
    this.detachKeyboardShortcuts = attachKeyboardShortcuts({
      onEnterWatchVariable: () => this.props.store.addVariable(),
      onSaveCode: () => this.props.store.saveCode(),
    });
  }

  componentWillUnmount() {
    if (this.detachKeyboardShortcuts) {
      this.detachKeyboardShortcuts();
    }
  }

  clearConsole = () => {
    if (this.consoleFeed.current && this.consoleFeed.current.state) {
      this.consoleFeed.current.state.logs = [];
    }
  };

  executeCode = () => {
    const { store } = this.props;

    try {
      this.clearConsole();
      store.execution.runCurrentTab(runtimeService);
    } catch (error) {
      console.error(error);
    }
  };

  stopExecution = () => {
    const { store } = this.props;
    this.clearConsole();
    store.execution.stop(runtimeService);
  };

  invokeContinuation = () => {
    const { store } = this.props;

    if (store.state.selectedTimePoint) {
      this.clearConsole();
      store.execution.resumeSelectedTimepoint(runtimeService);
    } else {
      alert('Please, select your Timepoint!');
    }
  };

  render() {
    return (
      <div className="main-page-container">
        <Header intro={intro} />
        <Group className="playground-container">
          <Sidebar appStore={this.props.store} />
          <Separator className="separator" />
          <Panel orientation={'vertical'} className="playground-content-container">
            <Group orientation="vertical">
              <Panel defaultSize={'50%'} className="top-panel">
                <Group>
                  <Panel minSize={'20vw'} className="codemirror-container">
                    <SimpleBar>
                      <EditorBar
                        appStore={this.props.store}
                        executeCode={this.executeCode}
                        stopExecution={this.stopExecution}
                      />
                    </SimpleBar>

                    {this.props.store.getSelectedEditor()}
                  </Panel>
                  <Separator className="separator" />
                  <Panel minSize={'20vw'} defaultSize={'50%'} className="console-container">
                    <Console ref={this.consoleFeed} />
                  </Panel>
                </Group>
              </Panel>
              <Separator className="separator" />
              <Panel>
                <TimelineViewer store={this.props.store} getEndTimes={runtimeService.getEndTimes} />
              </Panel>
            </Group>
          </Panel>
        </Group>
        <FAB
          appStore={this.props.store}
          executeCode={this.executeCode}
          stopExecution={this.stopExecution}
          invokeContinuation={this.invokeContinuation}
        />
      </div>
    );
  }
}

export default App;
