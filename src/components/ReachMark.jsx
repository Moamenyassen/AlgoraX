import reachIcon from '../assets/reach-icon.svg';

// The Reach logo (Route Pin): a map pin holding a three-stop route. Same file as the Reach app's mark.
const ReachMark = ({ size = 32, className = '' }) => (
    <img src={reachIcon} alt="" width={size} height={size} className={className} style={{ width: size, height: size }} />
);

export default ReachMark;
