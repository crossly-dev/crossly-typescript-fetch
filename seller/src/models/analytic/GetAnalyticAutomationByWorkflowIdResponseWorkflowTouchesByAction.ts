import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
  share?: number | null;
  relist?: number | null;
  bump?: number | null;
  priceChange?: number | null;
  offerSent?: number | null;
  offerAccepted?: number | null;
  offerCountered?: number | null;
  crosspost?: number | null;
  boost?: number | null;
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
  return GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSONTyped(json, false);
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'share': !exists(json, 'share') ? undefined : json['share'],
    'relist': !exists(json, 'relist') ? undefined : json['relist'],
    'bump': !exists(json, 'bump') ? undefined : json['bump'],
    'priceChange': !exists(json, 'price_change') ? undefined : json['price_change'],
    'offerSent': !exists(json, 'offer_sent') ? undefined : json['offer_sent'],
    'offerAccepted': !exists(json, 'offer_accepted') ? undefined : json['offer_accepted'],
    'offerCountered': !exists(json, 'offer_countered') ? undefined : json['offer_countered'],
    'crosspost': !exists(json, 'crosspost') ? undefined : json['crosspost'],
    'boost': !exists(json, 'boost') ? undefined : json['boost'],
  };
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'share': value.share,
    'relist': value.relist,
    'bump': value.bump,
    'price_change': value.priceChange,
    'offer_sent': value.offerSent,
    'offer_accepted': value.offerAccepted,
    'offer_countered': value.offerCountered,
    'crosspost': value.crosspost,
    'boost': value.boost,
  };
}

