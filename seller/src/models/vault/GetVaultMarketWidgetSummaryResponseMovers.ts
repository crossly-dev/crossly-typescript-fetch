import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWidgetSummaryResponseMoversItems,
  GetVaultMarketWidgetSummaryResponseMoversItemsFromJSON,
  GetVaultMarketWidgetSummaryResponseMoversItemsFromJSONTyped,
  GetVaultMarketWidgetSummaryResponseMoversItemsToJSON,
} from './GetVaultMarketWidgetSummaryResponseMoversItems.ts';

export interface GetVaultMarketWidgetSummaryResponseMovers {
  source: GetVaultMarketWidgetSummaryResponseMoversSourceEnum;
  items: Array<GetVaultMarketWidgetSummaryResponseMoversItems>;
}

export enum GetVaultMarketWidgetSummaryResponseMoversSourceEnum {
  Market = 'market',
  Holdings = 'holdings'
}

export function GetVaultMarketWidgetSummaryResponseMoversFromJSON(json: any): GetVaultMarketWidgetSummaryResponseMovers {
  return GetVaultMarketWidgetSummaryResponseMoversFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetSummaryResponseMoversFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponseMovers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'items': ((json['items'] as Array<any>).map(GetVaultMarketWidgetSummaryResponseMoversItemsFromJSON)),
  };
}

export function GetVaultMarketWidgetSummaryResponseMoversToJSON(value?: GetVaultMarketWidgetSummaryResponseMovers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'items': ((value.items as Array<any>).map(GetVaultMarketWidgetSummaryResponseMoversItemsToJSON)),
  };
}

