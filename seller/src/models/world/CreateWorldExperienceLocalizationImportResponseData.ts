import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceLocalizationImportResponseDataIssues,
  CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSON,
  CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSONTyped,
  CreateWorldExperienceLocalizationImportResponseDataIssuesToJSON,
} from './CreateWorldExperienceLocalizationImportResponseDataIssues.ts';
import {
  CreateWorldExperienceLocalizationImportResponseDataLocalesItem,
  CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSON,
  CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSONTyped,
  CreateWorldExperienceLocalizationImportResponseDataLocalesItemToJSON,
} from './CreateWorldExperienceLocalizationImportResponseDataLocalesItem.ts';
import {
  WorldExperienceLocalizationResponseData,
  WorldExperienceLocalizationResponseDataFromJSON,
  WorldExperienceLocalizationResponseDataFromJSONTyped,
  WorldExperienceLocalizationResponseDataToJSON,
} from '../common/WorldExperienceLocalizationResponseData.ts';

export interface CreateWorldExperienceLocalizationImportResponseData {
  issues: Array<CreateWorldExperienceLocalizationImportResponseDataIssues>;
  locales: Array<CreateWorldExperienceLocalizationImportResponseDataLocalesItem>;
  saved: boolean;
  localization: WorldExperienceLocalizationResponseData;
}

export function CreateWorldExperienceLocalizationImportResponseDataFromJSON(json: any): CreateWorldExperienceLocalizationImportResponseData {
  return CreateWorldExperienceLocalizationImportResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceLocalizationImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'issues': ((json['issues'] as Array<any>).map(CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSON)),
    'locales': ((json['locales'] as Array<any>).map(CreateWorldExperienceLocalizationImportResponseDataLocalesItemFromJSON)),
    'saved': json['saved'],
    'localization': WorldExperienceLocalizationResponseDataFromJSON(json['localization']),
  };
}

export function CreateWorldExperienceLocalizationImportResponseDataToJSON(value?: CreateWorldExperienceLocalizationImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'issues': ((value.issues as Array<any>).map(CreateWorldExperienceLocalizationImportResponseDataIssuesToJSON)),
    'locales': ((value.locales as Array<any>).map(CreateWorldExperienceLocalizationImportResponseDataLocalesItemToJSON)),
    'saved': value.saved,
    'localization': WorldExperienceLocalizationResponseDataToJSON(value.localization),
  };
}

