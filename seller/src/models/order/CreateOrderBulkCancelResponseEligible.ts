import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkCancelResponseEligible {
  orderId: string;
  orderNumber?: string | null;
  platform: string;
  /**
   * The reason codes the marketplace accepts for this order ([] = none known; the platform default applies).
   */
  reasons: Array<string>;
}

export function CreateOrderBulkCancelResponseEligibleFromJSON(json: any): CreateOrderBulkCancelResponseEligible {
  return CreateOrderBulkCancelResponseEligibleFromJSONTyped(json, false);
}

export function CreateOrderBulkCancelResponseEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseEligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'orderNumber': !exists(json, 'orderNumber') ? undefined : json['orderNumber'],
    'platform': json['platform'],
    'reasons': json['reasons'],
  };
}

export function CreateOrderBulkCancelResponseEligibleToJSON(value?: CreateOrderBulkCancelResponseEligible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'orderNumber': value.orderNumber,
    'platform': value.platform,
    'reasons': value.reasons,
  };
}

