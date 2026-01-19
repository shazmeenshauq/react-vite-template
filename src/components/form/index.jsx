import React from 'react';
import PropTypes from 'prop-types';

export const Form = ({ children, className = '', ...props }) => {
  return (
    <form className={className} {...props}>
      {children}
    </form>
  );
};

Form.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};
