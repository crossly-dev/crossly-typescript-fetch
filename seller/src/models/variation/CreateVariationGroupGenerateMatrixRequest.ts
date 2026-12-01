import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupGenerateMatrixRequestAxes,
  CreateVariationGroupGenerateMatrixRequestAxesFromJSON,
  CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped,
  CreateVariationGroupGenerateMatrixRequestAxesToJSON,
} from './CreateVariationGroupGenerateMatrixRequestAxes.ts';
import {
  CreateVariationGroupGenerateMatrixRequestCells,
  CreateVariationGroupGenerateMatrixRequestCellsFromJSON,
  CreateVariationGroupGenerateMatrixRequestCellsFromJSONTyped,
  CreateVariationGroupGenerateMatrixRequestCellsToJSON,
} from './CreateVariationGroupGenerateMatrixRequestCells.ts';

export interface CreateVariationGroupGenerateMatrixRequest {
  sourceListingId: string;
  axes: Array<CreateVariationGroupGenerateMatrixRequestAxes>;
  sourceOptions: { [key: string]: any; };
  cells: Array<CreateVariationGroupGenerateMatrixRequestCells>;
}

export function CreateVariationGroupGenerateMatrixRequestFromJSON(json: any): CreateVariationGroupGenerateMatrixRequest {
  return CreateVariationGroupGenerateMatrixRequestFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateMatrixRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourceListingId': json['sourceListingId'],
    'axes': ((json['axes'] as Array<any>).map(CreateVariationGroupGenerateMatrixRequestAxesFromJSON)),
    'sourceOptions': json['sourceOptions'],
    'cells': ((json['cells'] as Array<any>).map(CreateVariationGroupGenerateMatrixRequestCellsFromJSON)),
  };
}

export function CreateVariationGroupGenerateMatrixRequestToJSON(value?: CreateVariationGroupGenerateMatrixRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourceListingId': value.sourceListingId,
    'axes': ((value.axes as Array<any>).map(CreateVariationGroupGenerateMatrixRequestAxesToJSON)),
    'sourceOptions': value.sourceOptions,
    'cells': ((value.cells as Array<any>).map(CreateVariationGroupGenerateMatrixRequestCellsToJSON)),
  };
}

