const fs = require('fs');
let text = fs.readFileSync('src/pages/reviewer/NewListingWizard.tsx', 'utf8');
text = text.replace(/'Live Auction'/g, "t('trade_auction')");
text = text.replace(/'Negotiable'/g, "t('trade_negotiable')");
text = text.replace(/'Fixed Price'/g, "t('trade_fixed')");
text = text.replace(/'Buyers bid above floor price\.'/g, "t('trade_auction_desc')");
text = text.replace(/'Accept offers and counters\.'/g, "t('trade_negotiable_desc')");
text = text.replace(/'Publish at a fixed price\.'/g, "t('trade_fixed_desc')");
fs.writeFileSync('src/pages/reviewer/NewListingWizard.tsx', text);
