import { useParams, useNavigate, useLocation } from 'react-router-dom';
import React from 'react';

/**
 * HOC to inject react-router hooks into class components.
 * This is a functional HOC (allowed per task rules).
 */
export function withRouter(Component) {
  function WithRouterWrapper(props) {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    return (
      <Component
        {...props}
        params={params}
        navigate={navigate}
        location={location}
      />
    );
  }

  WithRouterWrapper.displayName = `WithRouter(${Component.displayName || Component.name || 'Component'})`;
  return WithRouterWrapper;
}
