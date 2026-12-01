import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataSteps,
  GetCreatorCollectionResponseDataStepsFromJSON,
  GetCreatorCollectionResponseDataStepsFromJSONTyped,
  GetCreatorCollectionResponseDataStepsToJSON,
} from './GetCreatorCollectionResponseDataSteps.ts';
import {
  GetCreatorCreationResponseDataFiles,
  GetCreatorCreationResponseDataFilesFromJSON,
  GetCreatorCreationResponseDataFilesFromJSONTyped,
  GetCreatorCreationResponseDataFilesToJSON,
} from './GetCreatorCreationResponseDataFiles.ts';
import {
  GetCreatorCreationResponseDataMint,
  GetCreatorCreationResponseDataMintFromJSON,
  GetCreatorCreationResponseDataMintFromJSONTyped,
  GetCreatorCreationResponseDataMintToJSON,
} from './GetCreatorCreationResponseDataMint.ts';
import {
  GetCreatorCreationResponseDataReviews,
  GetCreatorCreationResponseDataReviewsFromJSON,
  GetCreatorCreationResponseDataReviewsFromJSONTyped,
  GetCreatorCreationResponseDataReviewsToJSON,
} from './GetCreatorCreationResponseDataReviews.ts';
import {
  GetCreatorCreationResponseDataSales,
  GetCreatorCreationResponseDataSalesFromJSON,
  GetCreatorCreationResponseDataSalesFromJSONTyped,
  GetCreatorCreationResponseDataSalesToJSON,
} from './GetCreatorCreationResponseDataSales.ts';
import {
  GetCreatorCreationResponseDataSoldIn,
  GetCreatorCreationResponseDataSoldInFromJSON,
  GetCreatorCreationResponseDataSoldInFromJSONTyped,
  GetCreatorCreationResponseDataSoldInToJSON,
} from './GetCreatorCreationResponseDataSoldIn.ts';
import {
  ListCreatorCreationsItem,
  ListCreatorCreationsItemFromJSON,
  ListCreatorCreationsItemFromJSONTyped,
  ListCreatorCreationsItemToJSON,
} from './ListCreatorCreationsItem.ts';
import {
  ListCreatorReviewsItem,
  ListCreatorReviewsItemFromJSON,
  ListCreatorReviewsItemFromJSONTyped,
  ListCreatorReviewsItemToJSON,
} from './ListCreatorReviewsItem.ts';

export interface GetCreatorCreationResponseData {
  creation: ListCreatorCreationsItem;
  timeline: Array<GetCreatorCollectionResponseDataSteps>;
  history: Array<ListCreatorReviewsItem>;
  files: Array<GetCreatorCreationResponseDataFiles>;
  soldIn: GetCreatorCreationResponseDataSoldIn;
  sales: GetCreatorCreationResponseDataSales;
  reviews: GetCreatorCreationResponseDataReviews;
  mint: GetCreatorCreationResponseDataMint;
}

export function GetCreatorCreationResponseDataFromJSON(json: any): GetCreatorCreationResponseData {
  return GetCreatorCreationResponseDataFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creation': ListCreatorCreationsItemFromJSON(json['creation']),
    'timeline': ((json['timeline'] as Array<any>).map(GetCreatorCollectionResponseDataStepsFromJSON)),
    'history': ((json['history'] as Array<any>).map(ListCreatorReviewsItemFromJSON)),
    'files': ((json['files'] as Array<any>).map(GetCreatorCreationResponseDataFilesFromJSON)),
    'soldIn': GetCreatorCreationResponseDataSoldInFromJSON(json['soldIn']),
    'sales': GetCreatorCreationResponseDataSalesFromJSON(json['sales']),
    'reviews': GetCreatorCreationResponseDataReviewsFromJSON(json['reviews']),
    'mint': GetCreatorCreationResponseDataMintFromJSON(json['mint']),
  };
}

export function GetCreatorCreationResponseDataToJSON(value?: GetCreatorCreationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creation': ListCreatorCreationsItemToJSON(value.creation),
    'timeline': ((value.timeline as Array<any>).map(GetCreatorCollectionResponseDataStepsToJSON)),
    'history': ((value.history as Array<any>).map(ListCreatorReviewsItemToJSON)),
    'files': ((value.files as Array<any>).map(GetCreatorCreationResponseDataFilesToJSON)),
    'soldIn': GetCreatorCreationResponseDataSoldInToJSON(value.soldIn),
    'sales': GetCreatorCreationResponseDataSalesToJSON(value.sales),
    'reviews': GetCreatorCreationResponseDataReviewsToJSON(value.reviews),
    'mint': GetCreatorCreationResponseDataMintToJSON(value.mint),
  };
}

