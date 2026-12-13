import reachIcon from '../assets/reach-icon.svg';

// The Reach logo (R Route): the letter R drawn as one route from a start point to a stop. Same design as the Reach app.
const ReachMark = ({ size = 32, className = '' }) => (
    <img src={reachIcon} alt="" width={size} height={size} className={className} style={{ width: size, height: size }} />
);

export default ReachMark;
