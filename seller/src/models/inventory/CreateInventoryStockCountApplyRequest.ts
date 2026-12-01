import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryStockCountApplyRequest {
  /**
   * Mark identified units expected in the scope and never scanned as lost. Default false.
   */
  markMissingLost?: boolean;
  /**
   * Leave items nobody counted alone (a partial count). Default false: an uncounted item counts as 0.
   */
  onlyCounted?: boolean;
  /**
   * Push the new quantities to the marketplaces. Default true.
   */
  syncMarketplaces?: boolean;
}

export function CreateInventoryStockCountApplyRequestFromJSON(json: any): CreateInventoryStockCountApplyRequest {
  return CreateInventoryStockCountApplyRequestFromJSONTyped(json, false);
}

export function CreateInventoryStockCountApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'markMissingLost': !exists(json, 'markMissingLost') ? undefined : json['markMissingLost'],
    'onlyCounted': !exists(json, 'onlyCounted') ? undefined : json['onlyCounted'],
    'syncMarketplaces': !exists(json, 'syncMarketplaces') ? undefined : json['syncMarketplaces'],
  };
}

export function CreateInventoryStockCountApplyRequestToJSON(value?: CreateInventoryStockCountApplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'markMissingLost': value.markMissingLost,
    'onlyCounted': value.onlyCounted,
    'syncMarketplaces': value.syncMarketplaces,
  };
}

