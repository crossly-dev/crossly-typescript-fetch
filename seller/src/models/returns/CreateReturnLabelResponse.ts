import { exists, mapValues } from '../../runtime.ts';
export interface CreateReturnLabelResponse {
  returnId: string;
  /**
   * The printable label: the link the seller copies or sends the buyer.
   */
  labelUrl: string;
  shareUrl: string;
  trackingNumber?: string | null;
  carrier?: string | null;
  labelCostCents?: number | null;
  /**
   * The return already had this label; nothing was bought.
   */
  alreadyPurchased: boolean;
  /**
   * Sent to the buyer through the order's messages (null = not asked).
   */
  sent?: boolean | null;
  /**
   * The managing app was asked to send it (action authority).
   */
  relayed?: boolean | null;
}

export function CreateReturnLabelResponseFromJSON(json: any): CreateReturnLabelResponse {
  return CreateReturnLabelResponseFromJSONTyped(json, false);
}

export function CreateReturnLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnId': json['returnId'],
    'labelUrl': json['labelUrl'],
    'shareUrl': json['shareUrl'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'labelCostCents': !exists(json, 'labelCostCents') ? undefined : json['labelCostCents'],
    'alreadyPurchased': json['alreadyPurchased'],
    'sent': !exists(json, 'sent') ? undefined : json['sent'],
    'relayed': !exists(json, 'relayed') ? undefined : json['relayed'],
  };
}

export function CreateReturnLabelResponseToJSON(value?: CreateReturnLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnId': value.returnId,
    'labelUrl': value.labelUrl,
    'shareUrl': value.shareUrl,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'labelCostCents': value.labelCostCents,
    'alreadyPurchased': value.alreadyPurchased,
    'sent': value.sent,
    'relayed': value.relayed,
  };
}

