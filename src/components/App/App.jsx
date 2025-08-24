import React from 'react';
import Header from '../components/Header/Header';
import ResultContainer from '../components/ResultContainer/ResultContainer';
import SearchBox from '../components/SearchBox/SearchBox';
import './App.css';

import name from '@rstacruz/startup-name-generator';

class App extends React.Component {
  state = {
    headerText: "Just Name It!!",
    headerExpanded: true,
    suggestedNames: [],
  };

  handleInputChange = (inputText) => {
    this.setState({
      headerExpanded: !(inputText.length > 0),
      suggestedNames: (inputText.length > 0) ? name(inputText) : [],
    });
  };

  render() {
    return (
      <div>
        <Header
          headTitle={this.state.headerText}
          headerExpanded={this.state.headerExpanded}
        />
        <SearchBox onInputChange={this.handleInputChange} />
        <ResultContainer suggestedNames={this.state.suggestedNames} />
      </div>
    );
  }
}

export default App;
