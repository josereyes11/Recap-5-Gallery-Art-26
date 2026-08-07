import React from "react";

const MockSvg = React.forwardRef((props, ref) => <svg ref={ref} {...props} />);

export default MockSvg;
export const ReactComponent = MockSvg;
