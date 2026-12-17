/* eslint-disable no-unused-expressions, no-undef */
'use strict';
import { cleanup, fireEvent, render } from '@testing-library/react';
import Chai from 'chai';
import React from 'react';
import { MemoryRouter, Route, useLocation } from 'react-router-dom';
import Sinon from 'sinon';
import sinonChai from 'sinon-chai';
Chai.use(sinonChai);

import AppLink from '../../src/components/common/app-link';


// Helper to capture location changes
function LocationTracker({ spy }) {
  const location = useLocation();
  React.useEffect(() => {
    spy(location.pathname);
  }, [location, spy]);
  return null;
}
describe('AppLink component', () => {
  let handleClickSpy;
  let locationSpy;

  const mocks = {
    childText: 'test child type',
    href: '/mock/url'
  };

  beforeEach(() => {
    handleClickSpy = Sinon.spy();
    locationSpy = Sinon.spy();
  });

  afterEach(() => {
    cleanup();
  });

  it('will push new router url if href prop is passed', () => {
    const { getByText } = render(
      <MemoryRouter>
        <LocationTracker spy={locationSpy} />
        <Route path="*">
          <AppLink href={mocks.href} history={history} onClick={handleClickSpy}>
            {mocks.childText}
          </AppLink>
        </Route>
      </MemoryRouter>
    );
    const appLink = getByText(mocks.childText);
    fireEvent.click(appLink);

    expect(locationSpy.callCount).to.equal(2);
    expect(locationSpy).to.have.been.calledWith(mocks.href);
    expect(handleClickSpy).to.not.be.called;
  });

  it('will allow for a link default behaviour if ctrl button was pressed', () => {
    const { getByText } = render(
      <MemoryRouter>
        <LocationTracker spy={locationSpy} />
        <Route path="*">
          <AppLink href={mocks.href} onClick={handleClickSpy}>
            {mocks.childText}
          </AppLink>
        </Route>
      </MemoryRouter>
    );
    const appLink = getByText(mocks.childText);
    fireEvent.click(appLink, { ctrlKey: true });

    expect(locationSpy.callCount).to.equal(1);
    expect(handleClickSpy).to.not.be.called;
  });

  it('if only onClick prop was passed will call it', () => {
    const { getByText } = render(
      <AppLink onClick={handleClickSpy}>
        {mocks.childText}
      </AppLink>
    );
    const appLink = getByText(mocks.childText);
    fireEvent.click(appLink);

    expect(handleClickSpy).to.have.been.calledOnce;
  });
});
