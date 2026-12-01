import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface GetSourceSyncLocationResponse {
  platform: string;
  /**
   * 'shop' (Lightspeed R-Series), 'outlet' (X-Series) or 'location' (Square): what the seller calls it.
   */
  label: GetSourceSyncLocationResponseLabelEnum;
  selectedId?: string | null;
  locations: Array<ListIntegrationQuickbookTaxCodesItem>;
}

export enum GetSourceSyncLocationResponseLabelEnum {
  Location = 'location',
  Shop = 'shop',
  Outlet = 'outlet'
}

export function GetSourceSyncLocationResponseFromJSON(json: any): GetSourceSyncLocationResponse {
  return GetSourceSyncLocationResponseFromJSONTyped(json, false);
}

export function GetSourceSyncLocationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSourceSyncLocationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'label': json['label'],
    'selectedId': !exists(json, 'selectedId') ? undefined : json['selectedId'],
    'locations': ((json['locations'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
  };
}

export function GetSourceSyncLocationResponseToJSON(value?: GetSourceSyncLocationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'label': value.label,
    'selectedId': value.selectedId,
    'locations': ((value.locations as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
  };
}

