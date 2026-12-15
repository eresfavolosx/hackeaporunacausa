import React, { Component } from 'react';
import Footer from '../../components/Footer'
import './styles.scss';
import { getFirstUser } from '../../api';

const Nav = props => {
  return (
    <div className="app-header">
      {props.children}
    </div>
  );
};

const childrenWithProps = (
  children,
  props
) => React.Children.map(children, (child) => React.cloneElement(child, { appState: props }));

class App extends Component {
  constructor() {
    super();
    this.state = { loading: true };
  }

  componentDidMount() {
    this.request = new AbortController();
    const { signal } = this.request;
    getFirstUser(signal).then(mentor => {
      if (!signal.aborted) this.setState({ ...mentor, loading: false });
    }).catch(() => {
      if (!signal.aborted) this.setState({ loading: false, error: true });
    });
  }

  componentWillUnmount() {
    this.request.abort();
  }

  render() {
    return (
      <div className="app-wrapper">
        <Nav />
        <main className="app-body">
          {childrenWithProps(this.props.children, this.state)}
        </main>
        <Footer/>
      </div>
    )
  }
}
export default App;



