import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';

export interface GetBookNexusResponseDataWindows {
  trailing12: CreateListingTagRenameRequest;
  calendarYear: CreateListingTagRenameRequest;
}

export function GetBookNexusResponseDataWindowsFromJSON(json: any): GetBookNexusResponseDataWindows {
  return GetBookNexusResponseDataWindowsFromJSONTyped(json, false);
}

export function GetBookNexusResponseDataWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseDataWindows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trailing12': CreateListingTagRenameRequestFromJSON(json['trailing12']),
    'calendarYear': CreateListingTagRenameRequestFromJSON(json['calendarYear']),
  };
}

export function GetBookNexusResponseDataWindowsToJSON(value?: GetBookNexusResponseDataWindows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trailing12': CreateListingTagRenameRequestToJSON(value.trailing12),
    'calendarYear': CreateListingTagRenameRequestToJSON(value.calendarYear),
  };
}

