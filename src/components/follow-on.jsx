import {FaInstagram, FaXTwitter, FaYoutube} from "react-icons/fa6";

const FollowOn = () => {
  return (
    <div
      className="faded-text pt-2" //custom - faded-text
    >
      <span>Follow on:</span>
      <div className="flex gap-4 pt-3">
        
          <FaYoutube size={20} />
        
        
          <FaInstagram size={20} />
        
        
          <FaXTwitter size={20} />
        
      </div>
    </div>
  );
};

export default FollowOn;
