import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketAlertPrefResponseMatrixFill,
  GetVaultMarketAlertPrefResponseMatrixFillFromJSON,
  GetVaultMarketAlertPrefResponseMatrixFillFromJSONTyped,
  GetVaultMarketAlertPrefResponseMatrixFillToJSON,
} from './GetVaultMarketAlertPrefResponseMatrixFill.ts';

export interface GetVaultMarketAlertPrefResponseMatrix {
  fill: GetVaultMarketAlertPrefResponseMatrixFill;
  account: GetVaultMarketAlertPrefResponseMatrixFill;
  price: GetVaultMarketAlertPrefResponseMatrixFill;
  follow: GetVaultMarketAlertPrefResponseMatrixFill;
  auction: GetVaultMarketAlertPrefResponseMatrixFill;
  prediction: GetVaultMarketAlertPrefResponseMatrixFill;
  optionExpiry: GetVaultMarketAlertPrefResponseMatrixFill;
  marginCall: GetVaultMarketAlertPrefResponseMatrixFill;
  adl: GetVaultMarketAlertPrefResponseMatrixFill;
  p2pLoan: GetVaultMarketAlertPrefResponseMatrixFill;
  marketOpen: GetVaultMarketAlertPrefResponseMatrixFill;
  receiptToken: GetVaultMarketAlertPrefResponseMatrixFill;
  setGoal: GetVaultMarketAlertPrefResponseMatrixFill;
  shareOffering: GetVaultMarketAlertPrefResponseMatrixFill;
  shareVote: GetVaultMarketAlertPrefResponseMatrixFill;
  optionSettlement: GetVaultMarketAlertPrefResponseMatrixFill;
  predictionOdds: GetVaultMarketAlertPrefResponseMatrixFill;
}

export function GetVaultMarketAlertPrefResponseMatrixFromJSON(json: any): GetVaultMarketAlertPrefResponseMatrix {
  return GetVaultMarketAlertPrefResponseMatrixFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseMatrixFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseMatrix {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fill': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['fill']),
    'account': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['account']),
    'price': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['price']),
    'follow': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['follow']),
    'auction': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['auction']),
    'prediction': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['prediction']),
    'optionExpiry': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['option_expiry']),
    'marginCall': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['margin_call']),
    'adl': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['adl']),
    'p2pLoan': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['p2p_loan']),
    'marketOpen': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['market_open']),
    'receiptToken': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['receipt_token']),
    'setGoal': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['set_goal']),
    'shareOffering': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['share_offering']),
    'shareVote': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['share_vote']),
    'optionSettlement': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['option_settlement']),
    'predictionOdds': GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json['prediction_odds']),
  };
}

export function GetVaultMarketAlertPrefResponseMatrixToJSON(value?: GetVaultMarketAlertPrefResponseMatrix | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fill': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.fill),
    'account': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.account),
    'price': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.price),
    'follow': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.follow),
    'auction': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.auction),
    'prediction': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.prediction),
    'option_expiry': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.optionExpiry),
    'margin_call': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.marginCall),
    'adl': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.adl),
    'p2p_loan': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.p2pLoan),
    'market_open': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.marketOpen),
    'receipt_token': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.receiptToken),
    'set_goal': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.setGoal),
    'share_offering': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.shareOffering),
    'share_vote': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.shareVote),
    'option_settlement': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.optionSettlement),
    'prediction_odds': GetVaultMarketAlertPrefResponseMatrixFillToJSON(value.predictionOdds),
  };
}

