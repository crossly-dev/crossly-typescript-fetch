import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface UpdateDeviceResponse {
  data: ListIntegrationQuickbookTaxCodesItem;
}

export function UpdateDeviceResponseFromJSON(json: any): UpdateDeviceResponse {
  return UpdateDeviceResponseFromJSONTyped(json, false);
}

export function UpdateDeviceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListIntegrationQuickbookTaxCodesItemFromJSON(json['data']),
  };
}

export function UpdateDeviceResponseToJSON(value?: UpdateDeviceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListIntegrationQuickbookTaxCodesItemToJSON(value.data),
  };
}

