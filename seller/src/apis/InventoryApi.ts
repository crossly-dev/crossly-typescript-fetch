import * as runtime from '../runtime.ts';
import {
  CreateCatalogMatchConfirmResponse,
  CreateCatalogMatchConfirmResponseFromJSON,
  CreateCatalogMatchConfirmResponseToJSON,
  CreateInventoryAdjustRequest,
  CreateInventoryAdjustRequestFromJSON,
  CreateInventoryAdjustRequestToJSON,
  CreateInventoryAdjustResponse,
  CreateInventoryAdjustResponseFromJSON,
  CreateInventoryAdjustResponseToJSON,
  CreateInventoryBulkArchiveResponse,
  CreateInventoryBulkArchiveResponseFromJSON,
  CreateInventoryBulkArchiveResponseToJSON,
  CreateInventoryBulkDeleteRequest,
  CreateInventoryBulkDeleteRequestFromJSON,
  CreateInventoryBulkDeleteRequestToJSON,
  CreateInventoryBulkDeleteResponse,
  CreateInventoryBulkDeleteResponseFromJSON,
  CreateInventoryBulkDeleteResponseToJSON,
  CreateInventoryBulkLabelRequest,
  CreateInventoryBulkLabelRequestFromJSON,
  CreateInventoryBulkLabelRequestToJSON,
  CreateInventoryBulkLabelResponse,
  CreateInventoryBulkLabelResponseFromJSON,
  CreateInventoryBulkLabelResponseToJSON,
  CreateInventoryBulkQuantityResponse,
  CreateInventoryBulkQuantityResponseFromJSON,
  CreateInventoryBulkQuantityResponseToJSON,
  CreateInventoryBulkRestoreResponse,
  CreateInventoryBulkRestoreResponseFromJSON,
  CreateInventoryBulkRestoreResponseToJSON,
  CreateInventoryCatalogMatchRefreshResponse,
  CreateInventoryCatalogMatchRefreshResponseFromJSON,
  CreateInventoryCatalogMatchRefreshResponseToJSON,
  CreateInventoryCsvExportRequest,
  CreateInventoryCsvExportRequestFromJSON,
  CreateInventoryCsvExportRequestToJSON,
  CreateInventoryCsvImportRequest,
  CreateInventoryCsvImportRequestFromJSON,
  CreateInventoryCsvImportRequestToJSON,
  CreateInventoryCsvImportResponse,
  CreateInventoryCsvImportResponseFromJSON,
  CreateInventoryCsvImportResponseToJSON,
  CreateInventoryHoldReleaseRequest,
  CreateInventoryHoldReleaseRequestFromJSON,
  CreateInventoryHoldReleaseRequestToJSON,
  CreateInventoryHoldReleaseResponse,
  CreateInventoryHoldReleaseResponseFromJSON,
  CreateInventoryHoldReleaseResponseToJSON,
  CreateInventoryLabelPrintRequest,
  CreateInventoryLabelPrintRequestFromJSON,
  CreateInventoryLabelPrintRequestToJSON,
  CreateInventoryLabelPrintResponse,
  CreateInventoryLabelPrintResponseFromJSON,
  CreateInventoryLabelPrintResponseToJSON,
  CreateInventoryMergeRequest,
  CreateInventoryMergeRequestFromJSON,
  CreateInventoryMergeRequestToJSON,
  CreateInventoryMergeResponse,
  CreateInventoryMergeResponseFromJSON,
  CreateInventoryMergeResponseToJSON,
  CreateInventoryMoveRequest,
  CreateInventoryMoveRequestFromJSON,
  CreateInventoryMoveRequestToJSON,
  CreateInventoryMoveResponse,
  CreateInventoryMoveResponseFromJSON,
  CreateInventoryMoveResponseToJSON,
  CreateInventoryRequest,
  CreateInventoryRequestFromJSON,
  CreateInventoryRequestToJSON,
  CreateInventoryResponse,
  CreateInventoryResponseFromJSON,
  CreateInventoryResponseToJSON,
  CreateInventoryStockCountApplyRequest,
  CreateInventoryStockCountApplyRequestFromJSON,
  CreateInventoryStockCountApplyRequestToJSON,
  CreateInventoryStockCountApplyResponse,
  CreateInventoryStockCountApplyResponseFromJSON,
  CreateInventoryStockCountApplyResponseToJSON,
  CreateInventoryUnitIdentifierRequest,
  CreateInventoryUnitIdentifierRequestFromJSON,
  CreateInventoryUnitIdentifierRequestToJSON,
  CreateInventoryUnitIdentifierResponse,
  CreateInventoryUnitIdentifierResponseFromJSON,
  CreateInventoryUnitIdentifierResponseToJSON,
  CreateInventoryUnitLookupRequest,
  CreateInventoryUnitLookupRequestFromJSON,
  CreateInventoryUnitLookupRequestToJSON,
  CreateInventoryUnitLookupResponse,
  CreateInventoryUnitLookupResponseFromJSON,
  CreateInventoryUnitLookupResponseToJSON,
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestToJSON,
  CreateLocationRequest,
  CreateLocationRequestFromJSON,
  CreateLocationRequestToJSON,
  CreateRestockOrderPayWithFundingRequest,
  CreateRestockOrderPayWithFundingRequestFromJSON,
  CreateRestockOrderPayWithFundingRequestToJSON,
  CreateRestockOrderPayWithFundingResponse,
  CreateRestockOrderPayWithFundingResponseFromJSON,
  CreateRestockOrderPayWithFundingResponseToJSON,
  CreateRestockOrderReceiveRequest,
  CreateRestockOrderReceiveRequestFromJSON,
  CreateRestockOrderReceiveRequestToJSON,
  CreateRestockOrderReceiveResponse,
  CreateRestockOrderReceiveResponseFromJSON,
  CreateRestockOrderReceiveResponseToJSON,
  CreateRestockOrderRequest,
  CreateRestockOrderRequestFromJSON,
  CreateRestockOrderRequestToJSON,
  CreateRestockOrderResponse,
  CreateRestockOrderResponseFromJSON,
  CreateRestockOrderResponseToJSON,
  CreateSaleBulkDeleteRequest,
  CreateSaleBulkDeleteRequestFromJSON,
  CreateSaleBulkDeleteRequestToJSON,
  CreateSpatialPropertyDeedLeaseResponse,
  CreateSpatialPropertyDeedLeaseResponseFromJSON,
  CreateSpatialPropertyDeedLeaseResponseToJSON,
  CreateSpatialPropertyDeedListResponse,
  CreateSpatialPropertyDeedListResponseFromJSON,
  CreateSpatialPropertyDeedListResponseToJSON,
  CreateSpatialPropertyDeedMaintenanceResponse,
  CreateSpatialPropertyDeedMaintenanceResponseFromJSON,
  CreateSpatialPropertyDeedMaintenanceResponseToJSON,
  CreateSpatialPropertyLeaseEndResponse,
  CreateSpatialPropertyLeaseEndResponseFromJSON,
  CreateSpatialPropertyLeaseEndResponseToJSON,
  CreateSpatialPropertyLeaseRentResponse,
  CreateSpatialPropertyLeaseRentResponseFromJSON,
  CreateSpatialPropertyLeaseRentResponseToJSON,
  CreateSpatialPropertyListingBuyResponse,
  CreateSpatialPropertyListingBuyResponseFromJSON,
  CreateSpatialPropertyListingBuyResponseToJSON,
  CreateSpatialShopStaffPayResponse,
  CreateSpatialShopStaffPayResponseFromJSON,
  CreateSpatialShopStaffPayResponseToJSON,
  CreateSpatialStreetClaimResponse,
  CreateSpatialStreetClaimResponseFromJSON,
  CreateSpatialStreetClaimResponseToJSON,
  CreateSpatialStreetOwnedUpkeepResponse,
  CreateSpatialStreetOwnedUpkeepResponseFromJSON,
  CreateSpatialStreetOwnedUpkeepResponseToJSON,
  CreateSpatialStreetPlotBuyResponse,
  CreateSpatialStreetPlotBuyResponseFromJSON,
  CreateSpatialStreetPlotBuyResponseToJSON,
  CreateWorldCrewLeaveResponse,
  CreateWorldCrewLeaveResponseFromJSON,
  CreateWorldCrewLeaveResponseToJSON,
  CreateWorldMarketPlotRentResponse,
  CreateWorldMarketPlotRentResponseFromJSON,
  CreateWorldMarketPlotRentResponseToJSON,
  CreateWorldPartyWishlistResponse,
  CreateWorldPartyWishlistResponseFromJSON,
  CreateWorldPartyWishlistResponseToJSON,
  DeleteWorldJobShiftResponse,
  DeleteWorldJobShiftResponseFromJSON,
  DeleteWorldJobShiftResponseToJSON,
  DeleteWorldOutfitResponse,
  DeleteWorldOutfitResponseFromJSON,
  DeleteWorldOutfitResponseToJSON,
  GetGameEventSummaryResponse,
  GetGameEventSummaryResponseFromJSON,
  GetGameEventSummaryResponseToJSON,
  GetGameHuntBuildResponse,
  GetGameHuntBuildResponseFromJSON,
  GetGameHuntBuildResponseToJSON,
  GetGameLeaderboardResponse,
  GetGameLeaderboardResponseFromJSON,
  GetGameLeaderboardResponseToJSON,
  GetHomeResponse,
  GetHomeResponseFromJSON,
  GetHomeResponseToJSON,
  GetInventoryAgingResponse,
  GetInventoryAgingResponseFromJSON,
  GetInventoryAgingResponseToJSON,
  GetInventoryCatalogMatchResponse,
  GetInventoryCatalogMatchResponseFromJSON,
  GetInventoryCatalogMatchResponseToJSON,
  GetInventoryKitResponse,
  GetInventoryKitResponseFromJSON,
  GetInventoryKitResponseToJSON,
  GetInventoryLabelPrintSettingResponse,
  GetInventoryLabelPrintSettingResponseFromJSON,
  GetInventoryLabelPrintSettingResponseToJSON,
  GetInventoryLabelResponse,
  GetInventoryLabelResponseFromJSON,
  GetInventoryLabelResponseToJSON,
  GetInventoryLabelStatResponse,
  GetInventoryLabelStatResponseFromJSON,
  GetInventoryLabelStatResponseToJSON,
  GetInventoryResponse,
  GetInventoryResponseFromJSON,
  GetInventoryResponseToJSON,
  GetInventorySellThroughResponse,
  GetInventorySellThroughResponseFromJSON,
  GetInventorySellThroughResponseToJSON,
  GetInventoryStaleResponse,
  GetInventoryStaleResponseFromJSON,
  GetInventoryStaleResponseToJSON,
  GetInventoryStockCountResponse,
  GetInventoryStockCountResponseFromJSON,
  GetInventoryStockCountResponseToJSON,
  GetInventoryStockCountVarianceResponse,
  GetInventoryStockCountVarianceResponseFromJSON,
  GetInventoryStockCountVarianceResponseToJSON,
  GetInventoryValueHistoryResponse,
  GetInventoryValueHistoryResponseFromJSON,
  GetInventoryValueHistoryResponseToJSON,
  GetListingFacetResponse,
  GetListingFacetResponseFromJSON,
  GetListingFacetResponseToJSON,
  GetListingSkuExistResponse,
  GetListingSkuExistResponseFromJSON,
  GetListingSkuExistResponseToJSON,
  GetLocationContentResponse,
  GetLocationContentResponseFromJSON,
  GetLocationContentResponseToJSON,
  GetMainStageResponse,
  GetMainStageResponseFromJSON,
  GetMainStageResponseToJSON,
  GetPetMineResponse,
  GetPetMineResponseFromJSON,
  GetPetMineResponseToJSON,
  GetReputationMineResponse,
  GetReputationMineResponseFromJSON,
  GetReputationMineResponseToJSON,
  GetReputationResponse,
  GetReputationResponseFromJSON,
  GetReputationResponseToJSON,
  GetRestockOrderResponse,
  GetRestockOrderResponseFromJSON,
  GetRestockOrderResponseToJSON,
  GetSpatialAddressResponse,
  GetSpatialAddressResponseFromJSON,
  GetSpatialAddressResponseToJSON,
  GetSpatialAuctionPublicResponse,
  GetSpatialAuctionPublicResponseFromJSON,
  GetSpatialAuctionPublicResponseToJSON,
  GetSpatialAuctionRoomResponse,
  GetSpatialAuctionRoomResponseFromJSON,
  GetSpatialAuctionRoomResponseToJSON,
  GetSpatialEmoteResponse,
  GetSpatialEmoteResponseFromJSON,
  GetSpatialEmoteResponseToJSON,
  GetSpatialEmployeeConfigResponse,
  GetSpatialEmployeeConfigResponseFromJSON,
  GetSpatialEmployeeConfigResponseToJSON,
  GetSpatialPartyResponse,
  GetSpatialPartyResponseFromJSON,
  GetSpatialPartyResponseToJSON,
  GetSpatialPropertyResponse,
  GetSpatialPropertyResponseFromJSON,
  GetSpatialPropertyResponseToJSON,
  GetSpatialPublicResponse,
  GetSpatialPublicResponseFromJSON,
  GetSpatialPublicResponseToJSON,
  GetSpatialSceneResponse,
  GetSpatialSceneResponseFromJSON,
  GetSpatialSceneResponseToJSON,
  GetSpatialSceneWarehouseResponse,
  GetSpatialSceneWarehouseResponseFromJSON,
  GetSpatialSceneWarehouseResponseToJSON,
  GetSpatialShopStaffResponse,
  GetSpatialShopStaffResponseFromJSON,
  GetSpatialShopStaffResponseToJSON,
  GetSpatialStreetFoundingResponse,
  GetSpatialStreetFoundingResponseFromJSON,
  GetSpatialStreetFoundingResponseToJSON,
  GetSpatialStreetPlotQuoteResponse,
  GetSpatialStreetPlotQuoteResponseFromJSON,
  GetSpatialStreetPlotQuoteResponseToJSON,
  GetSpatialStreetResponse,
  GetSpatialStreetResponseFromJSON,
  GetSpatialStreetResponseToJSON,
  GetWorldPulseResponse,
  GetWorldPulseResponseFromJSON,
  GetWorldPulseResponseToJSON,
  GetWorldRoomFunnelResponse,
  GetWorldRoomFunnelResponseFromJSON,
  GetWorldRoomFunnelResponseToJSON,
  GetWorldShelfResponse,
  GetWorldShelfResponseFromJSON,
  GetWorldShelfResponseToJSON,
  GetWorldSkusCheapestResponse,
  GetWorldSkusCheapestResponseFromJSON,
  GetWorldSkusCheapestResponseToJSON,
  ListCatalogMatchesResponse,
  ListCatalogMatchesResponseFromJSON,
  ListCatalogMatchesResponseToJSON,
  ListFestivalsResponse,
  ListFestivalsResponseFromJSON,
  ListFestivalsResponseToJSON,
  ListGameBreakUpcomingResponse,
  ListGameBreakUpcomingResponseFromJSON,
  ListGameBreakUpcomingResponseToJSON,
  ListGameHuntMineResponse,
  ListGameHuntMineResponseFromJSON,
  ListGameHuntMineResponseToJSON,
  ListGameHuntsResponse,
  ListGameHuntsResponseFromJSON,
  ListGameHuntsResponseToJSON,
  ListGameResultMineResponse,
  ListGameResultMineResponseFromJSON,
  ListGameResultMineResponseToJSON,
  ListHomeMineBuildersResponse,
  ListHomeMineBuildersResponseFromJSON,
  ListHomeMineBuildersResponseToJSON,
  ListHomeOfTheWeekResponse,
  ListHomeOfTheWeekResponseFromJSON,
  ListHomeOfTheWeekResponseToJSON,
  ListInventoryActivityResponse,
  ListInventoryActivityResponseFromJSON,
  ListInventoryActivityResponseToJSON,
  ListInventoryAdjustmentsResponse,
  ListInventoryAdjustmentsResponseFromJSON,
  ListInventoryAdjustmentsResponseToJSON,
  ListInventoryHoldIssuesResponse,
  ListInventoryHoldIssuesResponseFromJSON,
  ListInventoryHoldIssuesResponseToJSON,
  ListInventoryHoldsResponse,
  ListInventoryHoldsResponseFromJSON,
  ListInventoryHoldsResponseToJSON,
  ListInventoryReorderResponse,
  ListInventoryReorderResponseFromJSON,
  ListInventoryReorderResponseToJSON,
  ListInventoryResponse,
  ListInventoryResponseFromJSON,
  ListInventoryResponseToJSON,
  ListInventoryStockCountsResponse,
  ListInventoryStockCountsResponseFromJSON,
  ListInventoryStockCountsResponseToJSON,
  ListInventoryUnitsResponse,
  ListInventoryUnitsResponseFromJSON,
  ListInventoryUnitsResponseToJSON,
  ListJobAppraisalsResponse,
  ListJobAppraisalsResponseFromJSON,
  ListJobAppraisalsResponseToJSON,
  ListJobShiftsResponse,
  ListJobShiftsResponseFromJSON,
  ListJobShiftsResponseToJSON,
  ListListingIdsResponse,
  ListListingIdsResponseFromJSON,
  ListListingIdsResponseToJSON,
  ListLocationsResponse,
  ListLocationsResponseFromJSON,
  ListLocationsResponseToJSON,
  ListMainStageEventsResponse,
  ListMainStageEventsResponseFromJSON,
  ListMainStageEventsResponseToJSON,
  ListRestockOrdersResponse,
  ListRestockOrdersResponseFromJSON,
  ListRestockOrdersResponseToJSON,
  ListSpatialAuctionRoomLotsResponse,
  ListSpatialAuctionRoomLotsResponseFromJSON,
  ListSpatialAuctionRoomLotsResponseToJSON,
  ListSpatialAuctionRoomsResponse,
  ListSpatialAuctionRoomsResponseFromJSON,
  ListSpatialAuctionRoomsResponseToJSON,
  ListSpatialDeedListingsResponse,
  ListSpatialDeedListingsResponseFromJSON,
  ListSpatialDeedListingsResponseToJSON,
  ListSpatialEmployeeSessionsResponse,
  ListSpatialEmployeeSessionsResponseFromJSON,
  ListSpatialEmployeeSessionsResponseToJSON,
  ListSpatialEmployeeUsageResponse,
  ListSpatialEmployeeUsageResponseFromJSON,
  ListSpatialEmployeeUsageResponseToJSON,
  ListSpatialMomentsResponse,
  ListSpatialMomentsResponseFromJSON,
  ListSpatialMomentsResponseToJSON,
  ListSpatialPublicOffersResponse,
  ListSpatialPublicOffersResponseFromJSON,
  ListSpatialPublicOffersResponseToJSON,
  ListSpatialPublicResponse,
  ListSpatialPublicResponseFromJSON,
  ListSpatialPublicResponseToJSON,
  ListSpatialSceneMovementsResponse,
  ListSpatialSceneMovementsResponseFromJSON,
  ListSpatialSceneMovementsResponseToJSON,
  ListSpatialScenesResponse,
  ListSpatialScenesResponseFromJSON,
  ListSpatialScenesResponseToJSON,
  ListSpatialShopAddressesResponse,
  ListSpatialShopAddressesResponseFromJSON,
  ListSpatialShopAddressesResponseToJSON,
  ListSpatialStaffingResponse,
  ListSpatialStaffingResponseFromJSON,
  ListSpatialStaffingResponseToJSON,
  ListSpatialStreetMineResponse,
  ListSpatialStreetMineResponseFromJSON,
  ListSpatialStreetMineResponseToJSON,
  ListSpatialStreetsResponse,
  ListSpatialStreetsResponseFromJSON,
  ListSpatialStreetsResponseToJSON,
  ListWorldBlocksResponse,
  ListWorldBlocksResponseFromJSON,
  ListWorldBlocksResponseToJSON,
  ListWorldItemSearchResponse,
  ListWorldItemSearchResponseFromJSON,
  ListWorldItemSearchResponseToJSON,
  ListWorldRoomWantsResponse,
  ListWorldRoomWantsResponseFromJSON,
  ListWorldRoomWantsResponseToJSON,
  LocationResponse,
  LocationResponseFromJSON,
  LocationResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  SearchInventoryUnitsResponse,
  SearchInventoryUnitsResponseFromJSON,
  SearchInventoryUnitsResponseToJSON,
  SpatialStreetResponse,
  SpatialStreetResponseFromJSON,
  SpatialStreetResponseToJSON,
  UpdateInventoryKitRequest,
  UpdateInventoryKitRequestFromJSON,
  UpdateInventoryKitRequestToJSON,
  UpdateInventoryKitResponse,
  UpdateInventoryKitResponseFromJSON,
  UpdateInventoryKitResponseToJSON,
  UpdateInventoryRequest,
  UpdateInventoryRequestFromJSON,
  UpdateInventoryRequestToJSON,
  UpdateLocationRequest,
  UpdateLocationRequestFromJSON,
  UpdateLocationRequestToJSON,
  UpdateOrderAssigneeByIdResponse,
  UpdateOrderAssigneeByIdResponseFromJSON,
  UpdateOrderAssigneeByIdResponseToJSON,
  UpdateOrderAssigneeResponse,
  UpdateOrderAssigneeResponseFromJSON,
  UpdateOrderAssigneeResponseToJSON,
  UpdateRestockOrderRequest,
  UpdateRestockOrderRequestFromJSON,
  UpdateRestockOrderRequestToJSON,
  UpdateSpatialEmployeeConfigRequest,
  UpdateSpatialEmployeeConfigRequestFromJSON,
  UpdateSpatialEmployeeConfigRequestToJSON,
  UpdateSpatialEmployeeConfigResponse,
  UpdateSpatialEmployeeConfigResponseFromJSON,
  UpdateSpatialEmployeeConfigResponseToJSON,
  UpdateSpatialShopStaffWageResponse,
  UpdateSpatialShopStaffWageResponseFromJSON,
  UpdateSpatialShopStaffWageResponseToJSON,
  UpdatedResponse,
  UpdatedResponseFromJSON,
  UpdatedResponseToJSON,
} from '../models/index.ts';

export interface CreateCatalogMatchConfirmRequest {
  id: string;
}

export interface CreateCatalogMatchDismissRequest {
  id: string;
}

export interface CreateInventoryOperationRequest {
  createInventoryRequest: CreateInventoryRequest;
}

export interface CreateInventoryAdjustOperationRequest {
  id: string;
  createInventoryAdjustRequest: CreateInventoryAdjustRequest;
}

export interface CreateInventoryBulkArchiveRequest {
  createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest;
}

export interface CreateInventoryBulkDeleteOperationRequest {
  createInventoryBulkDeleteRequest: CreateInventoryBulkDeleteRequest;
}

export interface CreateInventoryBulkLabelOperationRequest {
  createInventoryBulkLabelRequest: CreateInventoryBulkLabelRequest;
}

export interface CreateInventoryBulkRestoreRequest {
  createSaleBulkDeleteRequest: CreateSaleBulkDeleteRequest;
}

export interface CreateInventoryCatalogMatchRefreshRequest {
  id: string;
}

export interface CreateInventoryCsvExportOperationRequest {
  createInventoryCsvExportRequest?: CreateInventoryCsvExportRequest;
}

export interface CreateInventoryCsvImportOperationRequest {
  createInventoryCsvImportRequest: CreateInventoryCsvImportRequest;
}

export interface CreateInventoryHoldReleaseOperationRequest {
  holdId: string;
  createInventoryHoldReleaseRequest?: CreateInventoryHoldReleaseRequest;
}

export interface CreateInventoryLabelPrintOperationRequest {
  createInventoryLabelPrintRequest?: CreateInventoryLabelPrintRequest;
}

export interface CreateInventoryLabelRenameRequest {
  createListingTagRenameRequest: CreateListingTagRenameRequest;
}

export interface CreateInventoryMergeOperationRequest {
  createInventoryMergeRequest: CreateInventoryMergeRequest;
}

export interface CreateInventoryMoveOperationRequest {
  createInventoryMoveRequest: CreateInventoryMoveRequest;
}

export interface CreateInventoryStockCountApplyOperationRequest {
  id: string;
  createInventoryStockCountApplyRequest?: CreateInventoryStockCountApplyRequest;
}

export interface CreateInventoryUnitIdentifierOperationRequest {
  id: string;
  createInventoryUnitIdentifierRequest: CreateInventoryUnitIdentifierRequest;
}

export interface CreateInventoryUnitLookupOperationRequest {
  createInventoryUnitLookupRequest: CreateInventoryUnitLookupRequest;
}

export interface CreateLocationOperationRequest {
  createLocationRequest: CreateLocationRequest;
}

export interface CreateRestockOrderOperationRequest {
  createRestockOrderRequest: CreateRestockOrderRequest;
}

export interface CreateRestockOrderPayWithFundingOperationRequest {
  id: string;
  createRestockOrderPayWithFundingRequest: CreateRestockOrderPayWithFundingRequest;
}

export interface CreateRestockOrderReceiveOperationRequest {
  id: string;
  createRestockOrderReceiveRequest: CreateRestockOrderReceiveRequest;
}

export interface CreateSpatialPropertyDeedLeaseRequest {
  id: string;
}

export interface CreateSpatialPropertyDeedListRequest {
  id: string;
}

export interface CreateSpatialPropertyDeedMaintenanceRequest {
  id: string;
}

export interface CreateSpatialPropertyLeaseAcceptRequest {
  id: string;
}

export interface CreateSpatialPropertyLeaseEndRequest {
  id: string;
}

export interface CreateSpatialPropertyLeaseRentRequest {
  id: string;
}

export interface CreateSpatialPropertyListingBuyRequest {
  id: string;
}

export interface CreateSpatialPropertyListingCancelRequest {
  id: string;
}

export interface CreateSpatialShopStaffPayRequest {
  grantId: string;
}

export interface CreateSpatialStreetClaimRequest {
  slug: string;
}

export interface CreateSpatialStreetOwnedUpkeepRequest {
  id: string;
}

export interface CreateSpatialStreetPlotBuyRequest {
  slug: string;
  number: string;
}

export interface CreateSpatialStreetRequestFoundRequest {
  id: string;
}

export interface DeleteInventoryRequest {
  id: string;
}

export interface DeleteLocationRequest {
  id: string;
}

export interface DeleteRestockOrderRequest {
  id: string;
}

export interface DeleteSpatialStreetPlotRequest {
  slug: string;
}

export interface GetGameEventSummaryRequest {
  eventId: string;
}

export interface GetGameHuntBuildRequest {
  id: string;
}

export interface GetHomeRequest {
  slug: string;
}

export interface GetInventoryRequest {
  id: string;
}

export interface GetInventoryCatalogMatchRequest {
  id: string;
}

export interface GetInventoryKitRequest {
  id: string;
}

export interface GetInventorySellThroughRequest {
  start?: string;
  end?: string;
}

export interface GetInventorySkuExistRequest {
  sku: string;
}

export interface GetInventoryStaleRequest {
  days?: number;
  page?: number;
  pageSize?: number;
}

export interface GetInventoryStockCountRequest {
  id: string;
}

export interface GetInventoryStockCountVarianceRequest {
  id: string;
}

export interface GetInventoryValueHistoryRequest {
  days?: number;
}

export interface GetLocationContentRequest {
  id: string;
}

export interface GetReputationRequest {
  profile: string;
}

export interface GetRestockOrderRequest {
  id: string;
}

export interface GetSpatialAddressRequest {
  street: string;
  number: string;
}

export interface GetSpatialAuctionPublicRequest {
  slug: string;
}

export interface GetSpatialAuctionRoomRequest {
  sceneId: string;
}

export interface GetSpatialEmployeeConfigRequest {
  sceneId: string;
}

export interface GetSpatialPublicRequest {
  slug: string;
}

export interface GetSpatialSceneRequest {
  id: string;
}

export interface GetSpatialSceneWarehouseRequest {
  id: string;
}

export interface GetSpatialStreetRequest {
  slug: string;
}

export interface GetSpatialStreetPlotQuoteRequest {
  slug: string;
  number: string;
}

export interface GetWorldRoomFunnelRequest {
  sceneId: string;
  days?: number;
}

export interface GetWorldShelfRequest {
  listingSlug: string;
}

export interface GetWorldSkusCheapestRequest {
  skuId: string;
}

export interface ListCatalogMatchesRequest {
  limit?: number;
  before?: Date;
}

export interface ListGameHuntsRequest {
  place?: string;
}

export interface ListInventoryRequest {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  kind?: ListInventoryKindEnum;
  platforms?: string;
  platformMode?: ListInventoryPlatformModeEnum;
  kits?: ListInventoryKitsEnum;
  assignee?: string;
  sku?: string;
  updatedSince?: Date;
}

export interface ListInventoryActivityRequest {
  id: string;
  limit?: number;
}

export interface ListInventoryAdjustmentsRequest {
  reason?: ListInventoryAdjustmentsReasonEnum;
  from?: string;
  to?: string;
  itemId?: string;
  limit?: number;
  before?: string;
}

export interface ListInventoryHoldsRequest {
  id: string;
  history?: boolean;
}

export interface ListInventoryIdsRequest {
  status?: string;
  search?: string;
  category?: string;
  platform?: string;
  labels?: string;
  kind?: string;
  assignee?: string;
}

export interface ListInventoryReorderRequest {
  limit?: number;
}

export interface ListInventoryStockCountsRequest {
  status?: ListInventoryStockCountsStatusEnum;
  limit?: number;
}

export interface ListInventoryUnitsRequest {
  id: string;
}

export interface ListJobAppraisalsRequest {
  category?: string;
  limit?: number;
}

export interface ListJobShiftsRequest {
  limit?: number;
}

export interface ListLocationsRequest {
  archived?: boolean;
}

export interface ListRestockOrdersRequest {
  status?: ListRestockOrdersStatusEnum;
  limit?: number;
}

export interface ListSpatialAuctionRoomLotsRequest {
  sceneId: string;
}

export interface ListSpatialEmployeeSessionsRequest {
  since?: string;
  until?: string;
  sceneId?: string;
  unpaidOnly?: boolean;
  page?: number;
  limit?: number;
}

export interface ListSpatialEmployeeUsageRequest {
  since?: string;
  until?: string;
  sceneId?: string;
}

export interface ListSpatialMomentsRequest {
  limit?: number;
  ready?: ListSpatialMomentsReadyEnum;
}

export interface ListSpatialPublicOffersRequest {
  slug: string;
}

export interface ListSpatialSceneMovementsRequest {
  id: string;
}

export interface ListWorldItemSearchRequest {
  q?: string;
}

export interface ListWorldRoomWantsRequest {
  sceneId: string;
}

export interface SearchInventoryUnitsRequest {
  q?: string;
  status?: SearchInventoryUnitsStatusEnum;
  locationId?: string;
  itemId?: string;
  limit?: number;
  offset?: number;
}

export interface UpdateInventoryOperationRequest {
  id: string;
  updateInventoryRequest: UpdateInventoryRequest;
}

export interface UpdateInventoryAssigneeByIdRequest {
  id: string;
}

export interface UpdateInventoryKitOperationRequest {
  id: string;
  updateInventoryKitRequest: UpdateInventoryKitRequest;
}

export interface UpdateLocationOperationRequest {
  id: string;
  updateLocationRequest: UpdateLocationRequest;
}

export interface UpdateRestockOrderOperationRequest {
  id: string;
  updateRestockOrderRequest?: UpdateRestockOrderRequest;
}

export interface UpdateSpatialEmployeeConfigOperationRequest {
  updateSpatialEmployeeConfigRequest?: UpdateSpatialEmployeeConfigRequest;
}

export interface UpdateSpatialShopStaffWageRequest {
  grantId: string;
}

export class InventoryApi extends runtime.BaseAPI {

  /**
   * Confirm a catalog-match suggestion: links the item to the catalog product (sets its market_sku_id), so sold comps and market pricing apply to it.
   */
  async createCatalogMatchConfirmRaw(requestParameters: CreateCatalogMatchConfirmRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCatalogMatchConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCatalogMatchConfirm.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/catalog-matches/{id}/confirm`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCatalogMatchConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Confirm a catalog-match suggestion: links the item to the catalog product (sets its market_sku_id), so sold comps and market pricing apply to it.
   */
  async createCatalogMatchConfirm(requestParameters: CreateCatalogMatchConfirmRequest, initOverrides?: RequestInit): Promise<CreateCatalogMatchConfirmResponse> {
    const response = await this.createCatalogMatchConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Dismiss a catalog-match suggestion. That product is never suggested for this item again.
   */
  async createCatalogMatchDismissRaw(requestParameters: CreateCatalogMatchDismissRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateCatalogMatchConfirmResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createCatalogMatchDismiss.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/catalog-matches/{id}/dismiss`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateCatalogMatchConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Dismiss a catalog-match suggestion. That product is never suggested for this item again.
   */
  async createCatalogMatchDismiss(requestParameters: CreateCatalogMatchDismissRequest, initOverrides?: RequestInit): Promise<CreateCatalogMatchConfirmResponse> {
    const response = await this.createCatalogMatchDismissRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Create a new inventory item.
   */
  async createInventoryRaw(requestParameters: CreateInventoryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryResponse>> {
    if (requestParameters.createInventoryRequest === null || requestParameters.createInventoryRequest === undefined) {
      throw new runtime.RequiredError('createInventoryRequest','Required parameter requestParameters.createInventoryRequest was null or undefined when calling createInventory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryRequestToJSON(requestParameters.createInventoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryResponseFromJSON(jsonValue));
  }

  /**
   * Create a new inventory item.
   */
  async createInventory(requestParameters: CreateInventoryOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryResponse> {
    const response = await this.createInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send `delta` (signed) or `setTo`, and a `reason`: received, recount, damaged, lost, found, written_off, returned, transfer or correction. `note` is kept on the ledger row. `unitIds` (damaged / lost / written_off only) marks those identified units written off; with no delta it removes one per unit. Returns the ledger row (`adjustment`), the new counters and, when the marketplaces were updated, `cascade`. 400 `stock_adjustment_direction` when the reason runs the other way, `stock_adjustment_insufficient` when removing more than is available, `stock_adjustment_noop` for no change, `stock_adjustment_units_invalid` for units that are not on the shelf for this item.
   * Adjust stock with a reason.
   */
  async createInventoryAdjustRaw(requestParameters: CreateInventoryAdjustOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryAdjustResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInventoryAdjust.');
    }

    if (requestParameters.createInventoryAdjustRequest === null || requestParameters.createInventoryAdjustRequest === undefined) {
      throw new runtime.RequiredError('createInventoryAdjustRequest','Required parameter requestParameters.createInventoryAdjustRequest was null or undefined when calling createInventoryAdjust.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/adjust`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryAdjustRequestToJSON(requestParameters.createInventoryAdjustRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryAdjustResponseFromJSON(jsonValue));
  }

  /**
   * Send `delta` (signed) or `setTo`, and a `reason`: received, recount, damaged, lost, found, written_off, returned, transfer or correction. `note` is kept on the ledger row. `unitIds` (damaged / lost / written_off only) marks those identified units written off; with no delta it removes one per unit. Returns the ledger row (`adjustment`), the new counters and, when the marketplaces were updated, `cascade`. 400 `stock_adjustment_direction` when the reason runs the other way, `stock_adjustment_insufficient` when removing more than is available, `stock_adjustment_noop` for no change, `stock_adjustment_units_invalid` for units that are not on the shelf for this item.
   * Adjust stock with a reason.
   */
  async createInventoryAdjust(requestParameters: CreateInventoryAdjustOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryAdjustResponse> {
    const response = await this.createInventoryAdjustRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk archive inventory items (soft).
   */
  async createInventoryBulkArchiveRaw(requestParameters: CreateInventoryBulkArchiveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryBulkArchiveResponse>> {
    if (requestParameters.createSaleBulkDeleteRequest === null || requestParameters.createSaleBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createSaleBulkDeleteRequest','Required parameter requestParameters.createSaleBulkDeleteRequest was null or undefined when calling createInventoryBulkArchive.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/bulk-archive`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryBulkArchiveResponseFromJSON(jsonValue));
  }

  /**
   * Bulk archive inventory items (soft).
   */
  async createInventoryBulkArchive(requestParameters: CreateInventoryBulkArchiveRequest, initOverrides?: RequestInit): Promise<CreateInventoryBulkArchiveResponse> {
    const response = await this.createInventoryBulkArchiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk delete inventory items (delinks listings).
   */
  async createInventoryBulkDeleteRaw(requestParameters: CreateInventoryBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryBulkDeleteResponse>> {
    if (requestParameters.createInventoryBulkDeleteRequest === null || requestParameters.createInventoryBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createInventoryBulkDeleteRequest','Required parameter requestParameters.createInventoryBulkDeleteRequest was null or undefined when calling createInventoryBulkDelete.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/bulk-delete`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryBulkDeleteRequestToJSON(requestParameters.createInventoryBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryBulkDeleteResponseFromJSON(jsonValue));
  }

  /**
   * Bulk delete inventory items (delinks listings).
   */
  async createInventoryBulkDelete(requestParameters: CreateInventoryBulkDeleteOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryBulkDeleteResponse> {
    const response = await this.createInventoryBulkDeleteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Bulk add/remove labels on inventory items.
   */
  async createInventoryBulkLabelRaw(requestParameters: CreateInventoryBulkLabelOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryBulkLabelResponse>> {
    if (requestParameters.createInventoryBulkLabelRequest === null || requestParameters.createInventoryBulkLabelRequest === undefined) {
      throw new runtime.RequiredError('createInventoryBulkLabelRequest','Required parameter requestParameters.createInventoryBulkLabelRequest was null or undefined when calling createInventoryBulkLabel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/bulk-labels`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryBulkLabelRequestToJSON(requestParameters.createInventoryBulkLabelRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryBulkLabelResponseFromJSON(jsonValue));
  }

  /**
   * Bulk add/remove labels on inventory items.
   */
  async createInventoryBulkLabel(requestParameters: CreateInventoryBulkLabelOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryBulkLabelResponse> {
    const response = await this.createInventoryBulkLabelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Two bodies. {ids, mode: \"set\"|\"increase\"|\"decrease\", value, syncMarketplaces?} applies one value to every id. {mode: \"set\", items: [{id, quantity}], syncMarketplaces?} sets each item to its own quantity (1-5000 items, each id once; a repeated id, more than 5000 items, or a body mixing items with ids/value is a 400 naming both shapes). The value is the AVAILABLE stock (reserved units of open orders are kept). Stock changes at once; live listings are pushed in the background against the returned bulkJobId (anything dropping to 0 is delisted). Response: {affected, skipped, bulkJobId?}: skipped = ids that did not move (already at that number, or not yours). Send an Idempotency-Key to retry safely.
   * Set / add / subtract stock across many items, or set a stock per item; syncs live listings.
   */
  async createInventoryBulkQuantityRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryBulkQuantityResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/bulk-quantity`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryBulkQuantityResponseFromJSON(jsonValue));
  }

  /**
   * Two bodies. {ids, mode: \"set\"|\"increase\"|\"decrease\", value, syncMarketplaces?} applies one value to every id. {mode: \"set\", items: [{id, quantity}], syncMarketplaces?} sets each item to its own quantity (1-5000 items, each id once; a repeated id, more than 5000 items, or a body mixing items with ids/value is a 400 naming both shapes). The value is the AVAILABLE stock (reserved units of open orders are kept). Stock changes at once; live listings are pushed in the background against the returned bulkJobId (anything dropping to 0 is delisted). Response: {affected, skipped, bulkJobId?}: skipped = ids that did not move (already at that number, or not yours). Send an Idempotency-Key to retry safely.
   * Set / add / subtract stock across many items, or set a stock per item; syncs live listings.
   */
  async createInventoryBulkQuantity(initOverrides?: RequestInit): Promise<CreateInventoryBulkQuantityResponse> {
    const response = await this.createInventoryBulkQuantityRaw(initOverrides);
    return await response.value();
  }

  /**
   * Restore archived inventory items (status returns to active, or sold_out when no stock).
   */
  async createInventoryBulkRestoreRaw(requestParameters: CreateInventoryBulkRestoreRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryBulkRestoreResponse>> {
    if (requestParameters.createSaleBulkDeleteRequest === null || requestParameters.createSaleBulkDeleteRequest === undefined) {
      throw new runtime.RequiredError('createSaleBulkDeleteRequest','Required parameter requestParameters.createSaleBulkDeleteRequest was null or undefined when calling createInventoryBulkRestore.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/bulk-restore`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateSaleBulkDeleteRequestToJSON(requestParameters.createSaleBulkDeleteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryBulkRestoreResponseFromJSON(jsonValue));
  }

  /**
   * Restore archived inventory items (status returns to active, or sold_out when no stock).
   */
  async createInventoryBulkRestore(requestParameters: CreateInventoryBulkRestoreRequest, initOverrides?: RequestInit): Promise<CreateInventoryBulkRestoreResponse> {
    const response = await this.createInventoryBulkRestoreRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Run catalog matching for one item now. An identifier (UPC, style code, catalogue number) that resolves to exactly one product links it; otherwise likely products are returned as suggestions to confirm.
   */
  async createInventoryCatalogMatchRefreshRaw(requestParameters: CreateInventoryCatalogMatchRefreshRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryCatalogMatchRefreshResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInventoryCatalogMatchRefresh.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/catalog-matches/refresh`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryCatalogMatchRefreshResponseFromJSON(jsonValue));
  }

  /**
   * Run catalog matching for one item now. An identifier (UPC, style code, catalogue number) that resolves to exactly one product links it; otherwise likely products are returned as suggestions to confirm.
   */
  async createInventoryCatalogMatchRefresh(requestParameters: CreateInventoryCatalogMatchRefreshRequest, initOverrides?: RequestInit): Promise<CreateInventoryCatalogMatchRefreshResponse> {
    const response = await this.createInventoryCatalogMatchRefreshRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Export inventory as CSV. Round-trips back through csv/import.
   */
  async createInventoryCsvExportRaw(requestParameters: CreateInventoryCsvExportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<string>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/csv/export`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryCsvExportRequestToJSON(requestParameters.createInventoryCsvExportRequest),
    }, initOverrides);

    return new runtime.TextApiResponse(response) as any;
  }

  /**
   * Export inventory as CSV. Round-trips back through csv/import.
   */
  async createInventoryCsvExport(requestParameters: CreateInventoryCsvExportOperationRequest = {}, initOverrides?: RequestInit): Promise<string> {
    const response = await this.createInventoryCsvExportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import a CSV. Rows whose sku matches an existing item update it; others are added. Pass dryRun to preview.
   */
  async createInventoryCsvImportRaw(requestParameters: CreateInventoryCsvImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryCsvImportResponse>> {
    if (requestParameters.createInventoryCsvImportRequest === null || requestParameters.createInventoryCsvImportRequest === undefined) {
      throw new runtime.RequiredError('createInventoryCsvImportRequest','Required parameter requestParameters.createInventoryCsvImportRequest was null or undefined when calling createInventoryCsvImport.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/csv/import`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryCsvImportRequestToJSON(requestParameters.createInventoryCsvImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryCsvImportResponseFromJSON(jsonValue));
  }

  /**
   * Import a CSV. Rows whose sku matches an existing item update it; others are added. Pass dryRun to preview.
   */
  async createInventoryCsvImport(requestParameters: CreateInventoryCsvImportOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryCsvImportResponse> {
    const response = await this.createInventoryCsvImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Ends a hold now and puts its units back on sale. 404 for a hold that is not yours; 409 `hold_already_released` for one that already ended (released, converted to an order or expired).
   * Release an inventory hold.
   */
  async createInventoryHoldReleaseRaw(requestParameters: CreateInventoryHoldReleaseOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryHoldReleaseResponse>> {
    if (requestParameters.holdId === null || requestParameters.holdId === undefined) {
      throw new runtime.RequiredError('holdId','Required parameter requestParameters.holdId was null or undefined when calling createInventoryHoldRelease.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/holds/{holdId}/release`.replace(`{${"holdId"}}`, encodeURIComponent(String(requestParameters.holdId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryHoldReleaseRequestToJSON(requestParameters.createInventoryHoldReleaseRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryHoldReleaseResponseFromJSON(jsonValue));
  }

  /**
   * Ends a hold now and puts its units back on sale. 404 for a hold that is not yours; 409 `hold_already_released` for one that already ended (released, converted to an order or expired).
   * Release an inventory hold.
   */
  async createInventoryHoldRelease(requestParameters: CreateInventoryHoldReleaseOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryHoldReleaseResponse> {
    const response = await this.createInventoryHoldReleaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send `itemIds` OR `locationIds` (up to 500), optionally `template`, `fields` and `copies` (1-10); a missing template or field list is the store\'s default. Every label carries a QR of the item\'s (or location\'s) Crossly page, and a Code 128 barcode of its SKU (location code) where the template has one. Sent to your print station (the Crossly desktop app includes one) when it is online and prints the size: `{ mode: \"agent\", jobId, pdfUrl }`; otherwise, or with `pdfOnly`, `{ mode: \"pdf\", url, reason }`, a signed PDF link valid 10 minutes. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`. 404 when an id is not yours.
   * Print inventory labels: SKU / QR labels for items, or bin labels for locations.
   */
  async createInventoryLabelPrintRaw(requestParameters: CreateInventoryLabelPrintOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryLabelPrintResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels/print`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryLabelPrintRequestToJSON(requestParameters.createInventoryLabelPrintRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryLabelPrintResponseFromJSON(jsonValue));
  }

  /**
   * Send `itemIds` OR `locationIds` (up to 500), optionally `template`, `fields` and `copies` (1-10); a missing template or field list is the store\'s default. Every label carries a QR of the item\'s (or location\'s) Crossly page, and a Code 128 barcode of its SKU (location code) where the template has one. Sent to your print station (the Crossly desktop app includes one) when it is online and prints the size: `{ mode: \"agent\", jobId, pdfUrl }`; otherwise, or with `pdfOnly`, `{ mode: \"pdf\", url, reason }`, a signed PDF link valid 10 minutes. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`. 404 when an id is not yours.
   * Print inventory labels: SKU / QR labels for items, or bin labels for locations.
   */
  async createInventoryLabelPrint(requestParameters: CreateInventoryLabelPrintOperationRequest = {}, initOverrides?: RequestInit): Promise<CreateInventoryLabelPrintResponse> {
    const response = await this.createInventoryLabelPrintRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Rename a label across every inventory item.
   */
  async createInventoryLabelRenameRaw(requestParameters: CreateInventoryLabelRenameRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdatedResponse>> {
    if (requestParameters.createListingTagRenameRequest === null || requestParameters.createListingTagRenameRequest === undefined) {
      throw new runtime.RequiredError('createListingTagRenameRequest','Required parameter requestParameters.createListingTagRenameRequest was null or undefined when calling createInventoryLabelRename.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels/rename`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateListingTagRenameRequestToJSON(requestParameters.createListingTagRenameRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdatedResponseFromJSON(jsonValue));
  }

  /**
   * Rename a label across every inventory item.
   */
  async createInventoryLabelRename(requestParameters: CreateInventoryLabelRenameRequest, initOverrides?: RequestInit): Promise<UpdatedResponse> {
    const response = await this.createInventoryLabelRenameRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Merge inventory items that are the same physical item into one (stock is not summed).
   */
  async createInventoryMergeRaw(requestParameters: CreateInventoryMergeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryMergeResponse>> {
    if (requestParameters.createInventoryMergeRequest === null || requestParameters.createInventoryMergeRequest === undefined) {
      throw new runtime.RequiredError('createInventoryMergeRequest','Required parameter requestParameters.createInventoryMergeRequest was null or undefined when calling createInventoryMerge.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/merge`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryMergeRequestToJSON(requestParameters.createInventoryMergeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryMergeResponseFromJSON(jsonValue));
  }

  /**
   * Merge inventory items that are the same physical item into one (stock is not summed).
   */
  async createInventoryMerge(requestParameters: CreateInventoryMergeOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryMergeResponse> {
    const response = await this.createInventoryMergeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sets each item\'s location and its storage bin to the location\'s code; identified units that sat with the item move too. `unitIds` places single units (copies kept in another bin). `locationId: null` clears the location. Ids that are not yours come back in `skipped`. At most 500 of each.
   * Move inventory items to a location.
   */
  async createInventoryMoveRaw(requestParameters: CreateInventoryMoveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryMoveResponse>> {
    if (requestParameters.createInventoryMoveRequest === null || requestParameters.createInventoryMoveRequest === undefined) {
      throw new runtime.RequiredError('createInventoryMoveRequest','Required parameter requestParameters.createInventoryMoveRequest was null or undefined when calling createInventoryMove.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/move`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryMoveRequestToJSON(requestParameters.createInventoryMoveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryMoveResponseFromJSON(jsonValue));
  }

  /**
   * Sets each item\'s location and its storage bin to the location\'s code; identified units that sat with the item move too. `unitIds` places single units (copies kept in another bin). `locationId: null` clears the location. Ids that are not yours come back in `skipped`. At most 500 of each.
   * Move inventory items to a location.
   */
  async createInventoryMove(requestParameters: CreateInventoryMoveOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryMoveResponse> {
    const response = await this.createInventoryMoveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Moves each counted item by counted minus expected and closes the count (`applied`). `summary` says how many items moved, units added and removed, and units marked lost. 404 for a count that is not yours; 409 `stock_count_closed` for one already applied or cancelled.
   * Apply a stock count as a recount.
   */
  async createInventoryStockCountApplyRaw(requestParameters: CreateInventoryStockCountApplyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryStockCountApplyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInventoryStockCountApply.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/stock-counts/{id}/apply`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryStockCountApplyRequestToJSON(requestParameters.createInventoryStockCountApplyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryStockCountApplyResponseFromJSON(jsonValue));
  }

  /**
   * Moves each counted item by counted minus expected and closes the count (`applied`). `summary` says how many items moved, units added and removed, and units marked lost. 404 for a count that is not yours; 409 `stock_count_closed` for one already applied or cancelled.
   * Apply a stock count as a recount.
   */
  async createInventoryStockCountApply(requestParameters: CreateInventoryStockCountApplyOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryStockCountApplyResponse> {
    const response = await this.createInventoryStockCountApplyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Creates the unit lazily if no `unitId` is given. Recording BEFORE the item sells is what makes the identifier usable as evidence on a return — one first recorded after a dispute opens is graded `weak` and says so.
   * Record a serial, IMEI, or licence key against an inventory item.
   */
  async createInventoryUnitIdentifierRaw(requestParameters: CreateInventoryUnitIdentifierOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryUnitIdentifierResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createInventoryUnitIdentifier.');
    }

    if (requestParameters.createInventoryUnitIdentifierRequest === null || requestParameters.createInventoryUnitIdentifierRequest === undefined) {
      throw new runtime.RequiredError('createInventoryUnitIdentifierRequest','Required parameter requestParameters.createInventoryUnitIdentifierRequest was null or undefined when calling createInventoryUnitIdentifier.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/units/identifiers`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryUnitIdentifierRequestToJSON(requestParameters.createInventoryUnitIdentifierRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryUnitIdentifierResponseFromJSON(jsonValue));
  }

  /**
   * Creates the unit lazily if no `unitId` is given. Recording BEFORE the item sells is what makes the identifier usable as evidence on a return — one first recorded after a dispute opens is graded `weak` and says so.
   * Record a serial, IMEI, or licence key against an inventory item.
   */
  async createInventoryUnitIdentifier(requestParameters: CreateInventoryUnitIdentifierOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryUnitIdentifierResponse> {
    const response = await this.createInventoryUnitIdentifierRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * \"Have I ever seen this serial?\" — for when something arrives back and nobody knows which order it belongs to. Scoped to the caller, so it can never be used to probe another seller\'s stock. Send { namespace, value } for one namespace, or { code } with whatever a scanner read: a product passport code or passport URL, else an identifier in any namespace; the code form answers with the unit\'s status, order, serial and passport code.
   * Find a unit by identifier, or by any scanned code.
   */
  async createInventoryUnitLookupRaw(requestParameters: CreateInventoryUnitLookupOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryUnitLookupResponse>> {
    if (requestParameters.createInventoryUnitLookupRequest === null || requestParameters.createInventoryUnitLookupRequest === undefined) {
      throw new runtime.RequiredError('createInventoryUnitLookupRequest','Required parameter requestParameters.createInventoryUnitLookupRequest was null or undefined when calling createInventoryUnitLookup.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/units/lookup`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateInventoryUnitLookupRequestToJSON(requestParameters.createInventoryUnitLookupRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryUnitLookupResponseFromJSON(jsonValue));
  }

  /**
   * \"Have I ever seen this serial?\" — for when something arrives back and nobody knows which order it belongs to. Scoped to the caller, so it can never be used to probe another seller\'s stock. Send { namespace, value } for one namespace, or { code } with whatever a scanner read: a product passport code or passport URL, else an identifier in any namespace; the code form answers with the unit\'s status, order, serial and passport code.
   * Find a unit by identifier, or by any scanned code.
   */
  async createInventoryUnitLookup(requestParameters: CreateInventoryUnitLookupOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryUnitLookupResponse> {
    const response = await this.createInventoryUnitLookupRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `code` is what is printed on the shelf (A-3), unique among its live siblings (409 `location_code_taken`). `parentId` nests it (null = a root); `kind` defaults to one level below its parent (warehouse › zone › shelf › bin). `capacity` = units it holds at most. Trees nest at most 6 deep.
   * Create an inventory location.
   */
  async createLocationRaw(requestParameters: CreateLocationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LocationResponse>> {
    if (requestParameters.createLocationRequest === null || requestParameters.createLocationRequest === undefined) {
      throw new runtime.RequiredError('createLocationRequest','Required parameter requestParameters.createLocationRequest was null or undefined when calling createLocation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/locations`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateLocationRequestToJSON(requestParameters.createLocationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LocationResponseFromJSON(jsonValue));
  }

  /**
   * `code` is what is printed on the shelf (A-3), unique among its live siblings (409 `location_code_taken`). `parentId` nests it (null = a root); `kind` defaults to one level below its parent (warehouse › zone › shelf › bin). `capacity` = units it holds at most. Trees nest at most 6 deep.
   * Create an inventory location.
   */
  async createLocation(requestParameters: CreateLocationOperationRequest, initOverrides?: RequestInit): Promise<LocationResponse> {
    const response = await this.createLocationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A supplier, `lines` (each an existing `inventoryItemId` or a `newItem` { title, sku }, with `qty` and `unitCostCents`), optional `shippingCents` (split over the lines by value into the landed cost), `reference`, `expectedAt` and `note`. `status: ordered` creates it already sent; default `draft`.
   * Create a restock purchase order.
   */
  async createRestockOrderRaw(requestParameters: CreateRestockOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRestockOrderResponse>> {
    if (requestParameters.createRestockOrderRequest === null || requestParameters.createRestockOrderRequest === undefined) {
      throw new runtime.RequiredError('createRestockOrderRequest','Required parameter requestParameters.createRestockOrderRequest was null or undefined when calling createRestockOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRestockOrderRequestToJSON(requestParameters.createRestockOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRestockOrderResponseFromJSON(jsonValue));
  }

  /**
   * A supplier, `lines` (each an existing `inventoryItemId` or a `newItem` { title, sku }, with `qty` and `unitCostCents`), optional `shippingCents` (split over the lines by value into the landed cost), `reference`, `expectedAt` and `note`. `status: ordered` creates it already sent; default `draft`.
   * Create a restock purchase order.
   */
  async createRestockOrder(requestParameters: CreateRestockOrderOperationRequest, initOverrides?: RequestInit): Promise<CreateRestockOrderResponse> {
    const response = await this.createRestockOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draws the order total on the Crossly Funding line at `acceptedAprBps` (the APR from POST /v1/funding/draws/quote; a rate that moved is a 409). A supplier with a Crossly account is paid through the spend controls as an approved supplier (the draw may wait for approval: see `draw.stage`); any other supplier needs `invoiceRef` or `invoiceUrl`. One draw per order (409 `restock_order_already_paid`).
   * Pay a restock purchase order with Crossly Funding.
   */
  async createRestockOrderPayWithFundingRaw(requestParameters: CreateRestockOrderPayWithFundingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRestockOrderPayWithFundingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRestockOrderPayWithFunding.');
    }

    if (requestParameters.createRestockOrderPayWithFundingRequest === null || requestParameters.createRestockOrderPayWithFundingRequest === undefined) {
      throw new runtime.RequiredError('createRestockOrderPayWithFundingRequest','Required parameter requestParameters.createRestockOrderPayWithFundingRequest was null or undefined when calling createRestockOrderPayWithFunding.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders/{id}/pay-with-funding`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRestockOrderPayWithFundingRequestToJSON(requestParameters.createRestockOrderPayWithFundingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRestockOrderPayWithFundingResponseFromJSON(jsonValue));
  }

  /**
   * Draws the order total on the Crossly Funding line at `acceptedAprBps` (the APR from POST /v1/funding/draws/quote; a rate that moved is a 409). A supplier with a Crossly account is paid through the spend controls as an approved supplier (the draw may wait for approval: see `draw.stage`); any other supplier needs `invoiceRef` or `invoiceUrl`. One draw per order (409 `restock_order_already_paid`).
   * Pay a restock purchase order with Crossly Funding.
   */
  async createRestockOrderPayWithFunding(requestParameters: CreateRestockOrderPayWithFundingOperationRequest, initOverrides?: RequestInit): Promise<CreateRestockOrderPayWithFundingResponse> {
    const response = await this.createRestockOrderPayWithFundingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `lines: [{ lineId, qty }]`, never more than a line still has due (400 `restock_order_receive_invalid`). Units come into Available, a new-item line creates its item, each item\'s cost moves to the weighted average with the landed unit cost, and the receipt posts to Books as an Inventory purchases expense (`booksPosted`). The order is `received` once nothing is due.
   * Receive units of a restock purchase order into stock.
   */
  async createRestockOrderReceiveRaw(requestParameters: CreateRestockOrderReceiveOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRestockOrderReceiveResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createRestockOrderReceive.');
    }

    if (requestParameters.createRestockOrderReceiveRequest === null || requestParameters.createRestockOrderReceiveRequest === undefined) {
      throw new runtime.RequiredError('createRestockOrderReceiveRequest','Required parameter requestParameters.createRestockOrderReceiveRequest was null or undefined when calling createRestockOrderReceive.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders/{id}/receive`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateRestockOrderReceiveRequestToJSON(requestParameters.createRestockOrderReceiveRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRestockOrderReceiveResponseFromJSON(jsonValue));
  }

  /**
   * `lines: [{ lineId, qty }]`, never more than a line still has due (400 `restock_order_receive_invalid`). Units come into Available, a new-item line creates its item, each item\'s cost moves to the weighted average with the landed unit cost, and the receipt posts to Books as an Inventory purchases expense (`booksPosted`). The order is `received` once nothing is due.
   * Receive units of a restock purchase order into stock.
   */
  async createRestockOrderReceive(requestParameters: CreateRestockOrderReceiveOperationRequest, initOverrides?: RequestInit): Promise<CreateRestockOrderReceiveResponse> {
    const response = await this.createRestockOrderReceiveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ rentWeeklyCents }` ($1-$5,000). The plot must be vacant and its maintenance current. Terms freeze when a tenant accepts.
   * Offer your plot for lease.
   */
  async createSpatialPropertyDeedLeaseRaw(requestParameters: CreateSpatialPropertyDeedLeaseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyDeedLeaseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyDeedLease.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/deeds/{id}/lease`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyDeedLeaseResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ rentWeeklyCents }` ($1-$5,000). The plot must be vacant and its maintenance current. Terms freeze when a tenant accepts.
   * Offer your plot for lease.
   */
  async createSpatialPropertyDeedLease(requestParameters: CreateSpatialPropertyDeedLeaseRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyDeedLeaseResponse> {
    const response = await this.createSpatialPropertyDeedLeaseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ priceCents }` ($1-$100,000). The deed\'s maintenance must be current. A lease on it carries on with the buyer.
   * List your plot for resale.
   */
  async createSpatialPropertyDeedListRaw(requestParameters: CreateSpatialPropertyDeedListRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyDeedListResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyDeedList.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/deeds/{id}/list`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyDeedListResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ priceCents }` ($1-$100,000). The deed\'s maintenance must be current. A lease on it carries on with the buyer.
   * List your plot for resale.
   */
  async createSpatialPropertyDeedList(requestParameters: CreateSpatialPropertyDeedListRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyDeedListResponse> {
    const response = await this.createSpatialPropertyDeedListRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ weeks }` (1-12). Extends `paidThrough` from the later of now and the current date.
   * Pay a plot\'s maintenance forward.
   */
  async createSpatialPropertyDeedMaintenanceRaw(requestParameters: CreateSpatialPropertyDeedMaintenanceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyDeedMaintenanceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyDeedMaintenance.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/deeds/{id}/maintenance`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyDeedMaintenanceResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ weeks }` (1-12). Extends `paidThrough` from the later of now and the current date.
   * Pay a plot\'s maintenance forward.
   */
  async createSpatialPropertyDeedMaintenance(requestParameters: CreateSpatialPropertyDeedMaintenanceRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyDeedMaintenanceResponse> {
    const response = await this.createSpatialPropertyDeedMaintenanceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pays the first week to the owner from your EARNED CBX and moves your (public) shop onto the plot.
   * Take a plot on lease.
   */
  async createSpatialPropertyLeaseAcceptRaw(requestParameters: CreateSpatialPropertyLeaseAcceptRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldMarketPlotRentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyLeaseAccept.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/leases/{id}/accept`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldMarketPlotRentResponseFromJSON(jsonValue));
  }

  /**
   * Pays the first week to the owner from your EARNED CBX and moves your (public) shop onto the plot.
   * Take a plot on lease.
   */
  async createSpatialPropertyLeaseAccept(requestParameters: CreateSpatialPropertyLeaseAcceptRequest, initOverrides?: RequestInit): Promise<CreateWorldMarketPlotRentResponse> {
    const response = await this.createSpatialPropertyLeaseAcceptRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The tenant\'s showroom leaves the plot.
   * End a lease (owner or tenant).
   */
  async createSpatialPropertyLeaseEndRaw(requestParameters: CreateSpatialPropertyLeaseEndRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyLeaseEndResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyLeaseEnd.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/leases/{id}/end`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyLeaseEndResponseFromJSON(jsonValue));
  }

  /**
   * The tenant\'s showroom leaves the plot.
   * End a lease (owner or tenant).
   */
  async createSpatialPropertyLeaseEnd(requestParameters: CreateSpatialPropertyLeaseEndRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyLeaseEndResponse> {
    const response = await this.createSpatialPropertyLeaseEndRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ weeks }` (1-12). While the owner\'s deed is delinquent rent is WAIVED (`waived: true`), never collected.
   * Pay rent forward.
   */
  async createSpatialPropertyLeaseRentRaw(requestParameters: CreateSpatialPropertyLeaseRentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyLeaseRentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyLeaseRent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/leases/{id}/rent`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyLeaseRentResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ weeks }` (1-12). While the owner\'s deed is delinquent rent is WAIVED (`waived: true`), never collected.
   * Pay rent forward.
   */
  async createSpatialPropertyLeaseRent(requestParameters: CreateSpatialPropertyLeaseRentRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyLeaseRentResponse> {
    const response = await this.createSpatialPropertyLeaseRentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pays the asking price from your EARNED CBX to the seller (Crossly takes the 2% skim). The deed, its maintenance clock and any lease pass to you; your shop moves onto the plot if it is vacant. 409 if it has just sold.
   * Buy a plot on the resale market, in CBX.
   */
  async createSpatialPropertyListingBuyRaw(requestParameters: CreateSpatialPropertyListingBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialPropertyListingBuyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyListingBuy.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/listings/{id}/buy`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialPropertyListingBuyResponseFromJSON(jsonValue));
  }

  /**
   * Pays the asking price from your EARNED CBX to the seller (Crossly takes the 2% skim). The deed, its maintenance clock and any lease pass to you; your shop moves onto the plot if it is vacant. 409 if it has just sold.
   * Buy a plot on the resale market, in CBX.
   */
  async createSpatialPropertyListingBuy(requestParameters: CreateSpatialPropertyListingBuyRequest, initOverrides?: RequestInit): Promise<CreateSpatialPropertyListingBuyResponse> {
    const response = await this.createSpatialPropertyListingBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Only a listing nobody is buying right now.
   * Take your plot off the market.
   */
  async createSpatialPropertyListingCancelRaw(requestParameters: CreateSpatialPropertyListingCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldJobShiftResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialPropertyListingCancel.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property/listings/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldJobShiftResponseFromJSON(jsonValue));
  }

  /**
   * Only a listing nobody is buying right now.
   * Take your plot off the market.
   */
  async createSpatialPropertyListingCancel(requestParameters: CreateSpatialPropertyListingCancelRequest, initOverrides?: RequestInit): Promise<DeleteWorldJobShiftResponse> {
    const response = await this.createSpatialPropertyListingCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ weeks }` (1-4). Paid from your EARNED CBX to theirs. 403 while paying staff is not open.
   * Pay a staff member\'s wage forward.
   */
  async createSpatialShopStaffPayRaw(requestParameters: CreateSpatialShopStaffPayRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialShopStaffPayResponse>> {
    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling createSpatialShopStaffPay.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/shop/staff/{grantId}/pay`.replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialShopStaffPayResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ weeks }` (1-4). Paid from your EARNED CBX to theirs. 403 while paying staff is not open.
   * Pay a staff member\'s wage forward.
   */
  async createSpatialShopStaffPay(requestParameters: CreateSpatialShopStaffPayRequest, initOverrides?: RequestInit): Promise<CreateSpatialShopStaffPayResponse> {
    const response = await this.createSpatialShopStaffPayRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Seats your shop on the lowest vacant plot of an OPEN street and returns its `index` and `address`; calling it again returns the plot you already have. Your shop must be public (400 otherwise). A street that takes shops by application or invitation answers 400; a full street you do not own answers 409. Main Street grows instead of filling.
   * Put your shop on a street.
   */
  async createSpatialStreetClaimRaw(requestParameters: CreateSpatialStreetClaimRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialStreetClaimResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createSpatialStreetClaim.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/{slug}/claim`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialStreetClaimResponseFromJSON(jsonValue));
  }

  /**
   * Seats your shop on the lowest vacant plot of an OPEN street and returns its `index` and `address`; calling it again returns the plot you already have. Your shop must be public (400 otherwise). A street that takes shops by application or invitation answers 400; a full street you do not own answers 409. Main Street grows instead of filling.
   * Put your shop on a street.
   */
  async createSpatialStreetClaim(requestParameters: CreateSpatialStreetClaimRequest, initOverrides?: RequestInit): Promise<CreateSpatialStreetClaimResponse> {
    const response = await this.createSpatialStreetClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ weeks }` (1-12). Extends `paidThrough` from the later of now and the current date.
   * Pay a street\'s upkeep forward.
   */
  async createSpatialStreetOwnedUpkeepRaw(requestParameters: CreateSpatialStreetOwnedUpkeepRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialStreetOwnedUpkeepResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialStreetOwnedUpkeep.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/owned/{id}/upkeep`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialStreetOwnedUpkeepResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ weeks }` (1-12). Extends `paidThrough` from the later of now and the current date.
   * Pay a street\'s upkeep forward.
   */
  async createSpatialStreetOwnedUpkeep(requestParameters: CreateSpatialStreetOwnedUpkeepRequest, initOverrides?: RequestInit): Promise<CreateSpatialStreetOwnedUpkeepResponse> {
    const response = await this.createSpatialStreetOwnedUpkeepRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pays the quoted price from your EARNED CBX at spot and moves your shop onto the plot. Includes the first weeks of maintenance. 409 if the plot is taken or was just bought; 403 while property is not open.
   * Buy a vacant plot from Crossly, in CBX.
   */
  async createSpatialStreetPlotBuyRaw(requestParameters: CreateSpatialStreetPlotBuyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateSpatialStreetPlotBuyResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling createSpatialStreetPlotBuy.');
    }

    if (requestParameters.number === null || requestParameters.number === undefined) {
      throw new runtime.RequiredError('number','Required parameter requestParameters.number was null or undefined when calling createSpatialStreetPlotBuy.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/{slug}/plots/{number}/buy`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"number"}}`, encodeURIComponent(String(requestParameters.number))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateSpatialStreetPlotBuyResponseFromJSON(jsonValue));
  }

  /**
   * Pays the quoted price from your EARNED CBX at spot and moves your shop onto the plot. Includes the first weeks of maintenance. 409 if the plot is taken or was just bought; 403 while property is not open.
   * Buy a vacant plot from Crossly, in CBX.
   */
  async createSpatialStreetPlotBuy(requestParameters: CreateSpatialStreetPlotBuyRequest, initOverrides?: RequestInit): Promise<CreateSpatialStreetPlotBuyResponse> {
    const response = await this.createSpatialStreetPlotBuyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ name, slug?, admission? }`. Free: the name (3-32 letters, numbers, spaces and \' & . -) and its web address (derived from the name when omitted) are held for Crossly\'s review. Crossly\'s own streets and room addresses are never available. You need a public shop, and hold one street at most. 409 when the address is taken or you already hold one.
   * Ask to found a street.
   */
  async createSpatialStreetRequestRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/requests`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ name, slug?, admission? }`. Free: the name (3-32 letters, numbers, spaces and \' & . -) and its web address (derived from the name when omitted) are held for Crossly\'s review. Crossly\'s own streets and room addresses are never available. You need a public shop, and hold one street at most. 409 when the address is taken or you already hold one.
   * Ask to found a street.
   */
  async createSpatialStreetRequest(initOverrides?: RequestInit): Promise<SpatialStreetResponse> {
    const response = await this.createSpatialStreetRequestRaw(initOverrides);
    return await response.value();
  }

  /**
   * Pays the founding premium from your EARNED CBX at spot and opens the street: its plots exist, the first weeks of upkeep are included, and your shop stands on it. 403 \"CBX opens at mint\" until the token is live; 409 before approval.
   * Found an approved street, in CBX.
   */
  async createSpatialStreetRequestFoundRaw(requestParameters: CreateSpatialStreetRequestFoundRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SpatialStreetResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createSpatialStreetRequestFound.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/requests/{id}/found`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SpatialStreetResponseFromJSON(jsonValue));
  }

  /**
   * Pays the founding premium from your EARNED CBX at spot and opens the street: its plots exist, the first weeks of upkeep are included, and your shop stands on it. 403 \"CBX opens at mint\" until the token is live; 409 before approval.
   * Found an approved street, in CBX.
   */
  async createSpatialStreetRequestFound(requestParameters: CreateSpatialStreetRequestFoundRequest, initOverrides?: RequestInit): Promise<SpatialStreetResponse> {
    const response = await this.createSpatialStreetRequestFoundRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Soft-archive an inventory item.
   */
  async deleteInventoryRaw(requestParameters: DeleteInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteInventory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Soft-archive an inventory item.
   */
  async deleteInventory(requestParameters: DeleteInventoryRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hides it from pickers; its history stays. 409 `location_not_empty` while items, units or live child locations are in it: move them first.
   * Archive an inventory location.
   */
  async deleteLocationRaw(requestParameters: DeleteLocationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LocationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteLocation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/locations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LocationResponseFromJSON(jsonValue));
  }

  /**
   * Hides it from pickers; its history stays. 409 `location_not_empty` while items, units or live child locations are in it: move them first.
   * Archive an inventory location.
   */
  async deleteLocation(requestParameters: DeleteLocationRequest, initOverrides?: RequestInit): Promise<LocationResponse> {
    const response = await this.deleteLocationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A sent order is closed instead (409 `restock_order_locked`).
   * Delete a draft restock purchase order.
   */
  async deleteRestockOrderRaw(requestParameters: DeleteRestockOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteWorldOutfitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteRestockOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteWorldOutfitResponseFromJSON(jsonValue));
  }

  /**
   * A sent order is closed instead (409 `restock_order_locked`).
   * Delete a draft restock purchase order.
   */
  async deleteRestockOrder(requestParameters: DeleteRestockOrderRequest, initOverrides?: RequestInit): Promise<DeleteWorldOutfitResponse> {
    const response = await this.deleteRestockOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The plot goes vacant and its address may be taken by another shop. `left: false` when your shop was not on it.
   * Take your shop off a street.
   */
  async deleteSpatialStreetPlotRaw(requestParameters: DeleteSpatialStreetPlotRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldCrewLeaveResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling deleteSpatialStreetPlot.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/{slug}/plot`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldCrewLeaveResponseFromJSON(jsonValue));
  }

  /**
   * The plot goes vacant and its address may be taken by another shop. `left: false` when your shop was not on it.
   * Take your shop off a street.
   */
  async deleteSpatialStreetPlot(requestParameters: DeleteSpatialStreetPlotRequest, initOverrides?: RequestInit): Promise<CreateWorldCrewLeaveResponse> {
    const response = await this.deleteSpatialStreetPlotRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The results of one of your metaverse events (a Branding event of type scavenger_hunt or pack_break): for a hunt -- status, place, coins and clues, players, finishers, winners (place, masked name, when) and the rewards paid or failed per kind; for a pack break -- status, whether it is live on the stage, spots, spots sold and hits revealed. 404 for an event that is not a World event of yours.
   */
  async getGameEventSummaryRaw(requestParameters: GetGameEventSummaryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGameEventSummaryResponse>> {
    if (requestParameters.eventId === null || requestParameters.eventId === undefined) {
      throw new runtime.RequiredError('eventId','Required parameter requestParameters.eventId was null or undefined when calling getGameEventSummary.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/events/{eventId}/summary`.replace(`{${"eventId"}}`, encodeURIComponent(String(requestParameters.eventId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGameEventSummaryResponseFromJSON(jsonValue));
  }

  /**
   * The results of one of your metaverse events (a Branding event of type scavenger_hunt or pack_break): for a hunt -- status, place, coins and clues, players, finishers, winners (place, masked name, when) and the rewards paid or failed per kind; for a pack break -- status, whether it is live on the stage, spots, spots sold and hits revealed. 404 for an event that is not a World event of yours.
   */
  async getGameEventSummary(requestParameters: GetGameEventSummaryRequest, initOverrides?: RequestInit): Promise<GetGameEventSummaryResponse> {
    const response = await this.getGameEventSummaryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One of your scavenger hunts as the in-world builder sees it: place, rules (days, time limit, hints, winners, ordered), rewards, the build document (coins and clue signs with positions), what still blocks publishing, and buildLink -- the Worlds app link that opens the builder. Read-only: coins are placed in the World.
   */
  async getGameHuntBuildRaw(requestParameters: GetGameHuntBuildRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGameHuntBuildResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getGameHuntBuild.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/hunts/{id}/build`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGameHuntBuildResponseFromJSON(jsonValue));
  }

  /**
   * One of your scavenger hunts as the in-world builder sees it: place, rules (days, time limit, hints, winners, ordered), rewards, the build document (coins and clue signs with positions), what still blocks publishing, and buildLink -- the Worlds app link that opens the builder. Read-only: coins are placed in the World.
   */
  async getGameHuntBuild(requestParameters: GetGameHuntBuildRequest, initOverrides?: RequestInit): Promise<GetGameHuntBuildResponse> {
    const response = await this.getGameHuntBuildRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Game leaderboards: for each of Price Guess (wins, then points), scavenger hunts (finished) and speed trades (won), the top ten this week (Monday 00:00 UTC on) under week and of all time under all -- rank, name, named, value and, for Price Guess, score. A name appears only for somebody who chose to be seen by name in Crossly World; everyone else is \"A player\" in their place.
   */
  async getGameLeaderboardRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetGameLeaderboardResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/leaderboards`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetGameLeaderboardResponseFromJSON(jsonValue));
  }

  /**
   * Game leaderboards: for each of Price Guess (wins, then points), scavenger hunts (finished) and speed trades (won), the top ten this week (Monday 00:00 UTC on) under week and of all time under all -- rank, name, named, value and, for Price Guess, score. A name appears only for somebody who chose to be seen by name in Crossly World; everyone else is \"A player\" in their place.
   */
  async getGameLeaderboard(initOverrides?: RequestInit): Promise<GetGameLeaderboardResponse> {
    const response = await this.getGameLeaderboardRaw(initOverrides);
    return await response.value();
  }

  /**
   * A home by its address, as you may see it: open homes to anybody, friends-only homes to mutual follows, locked homes to their owner. 404 when you may not enter.
   */
  async getHomeRaw(requestParameters: GetHomeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetHomeResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getHome.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/homes/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetHomeResponseFromJSON(jsonValue));
  }

  /**
   * A home by its address, as you may see it: open homes to anybody, friends-only homes to mutual follows, locked homes to their owner. 404 when you may not enter.
   */
  async getHome(requestParameters: GetHomeRequest, initOverrides?: RequestInit): Promise<GetHomeResponse> {
    const response = await this.getHomeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World home: its address, privacy (open / friends / locked), theme, the room, the layout (each piece with what it shows -- things you no longer own are left out at read time) and the guestbook. Made on first read.
   */
  async getHomeMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetHomeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/homes/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetHomeResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World home: its address, privacy (open / friends / locked), theme, the room, the layout (each piece with what it shows -- things you no longer own are left out at read time) and the guestbook. Made on first read.
   */
  async getHomeMine(initOverrides?: RequestInit): Promise<GetHomeResponse> {
    const response = await this.getHomeMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Get one inventory item with platform listings.
   */
  async getInventoryRaw(requestParameters: GetInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInventory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryResponseFromJSON(jsonValue));
  }

  /**
   * Get one inventory item with platform listings.
   */
  async getInventory(requestParameters: GetInventoryRequest, initOverrides?: RequestInit): Promise<GetInventoryResponse> {
    const response = await this.getInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Unsold stock by days since first listed (unlisted, 0-7, 7-30, 30-90, 90+), each bucket with items, units, known cost (items without a cost counted separately) and listed value.
   */
  async getInventoryAgingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryAgingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/aging`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryAgingResponseFromJSON(jsonValue));
  }

  /**
   * Unsold stock by days since first listed (unlisted, 0-7, 7-30, 30-90, 90+), each bucket with items, units, known cost (items without a cost counted separately) and listed value.
   */
  async getInventoryAging(initOverrides?: RequestInit): Promise<GetInventoryAgingResponse> {
    const response = await this.getInventoryAgingRaw(initOverrides);
    return await response.value();
  }

  /**
   * One inventory item\'s catalog binding (if confirmed) and its pending match suggestions.
   */
  async getInventoryCatalogMatchRaw(requestParameters: GetInventoryCatalogMatchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryCatalogMatchResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInventoryCatalogMatch.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/catalog-matches`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryCatalogMatchResponseFromJSON(jsonValue));
  }

  /**
   * One inventory item\'s catalog binding (if confirmed) and its pending match suggestions.
   */
  async getInventoryCatalogMatch(requestParameters: GetInventoryCatalogMatchRequest, initOverrides?: RequestInit): Promise<GetInventoryCatalogMatchResponse> {
    const response = await this.getInventoryCatalogMatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Distinct brands + categories across this user\'s inventory.
   */
  async getInventoryFacetRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingFacetResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/facets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingFacetResponseFromJSON(jsonValue));
  }

  /**
   * Distinct brands + categories across this user\'s inventory.
   */
  async getInventoryFacet(initOverrides?: RequestInit): Promise<GetListingFacetResponse> {
    const response = await this.getInventoryFacetRaw(initOverrides);
    return await response.value();
  }

  /**
   * A kit is an inventory item made of other items (a card lot, a gift set, a multi-pack). `isKit` says whether this item is one; `components` lists each item with its `qty` per kit, its `available` stock, the `kitsPossible` it alone allows and whether it is the `limiting` one. `available` is the number of complete kits the components make: what every marketplace the kit is listed on advertises. A plain item returns `isKit: false` and no components. 404 when the item is not yours.
   * Get an inventory kit\'s contents.
   */
  async getInventoryKitRaw(requestParameters: GetInventoryKitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryKitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInventoryKit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/kit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryKitResponseFromJSON(jsonValue));
  }

  /**
   * A kit is an inventory item made of other items (a card lot, a gift set, a multi-pack). `isKit` says whether this item is one; `components` lists each item with its `qty` per kit, its `available` stock, the `kitsPossible` it alone allows and whether it is the `limiting` one. `available` is the number of complete kits the components make: what every marketplace the kit is listed on advertises. A plain item returns `isKit: false` and no components. 404 when the item is not yours.
   * Get an inventory kit\'s contents.
   */
  async getInventoryKit(requestParameters: GetInventoryKitRequest, initOverrides?: RequestInit): Promise<GetInventoryKitResponse> {
    const response = await this.getInventoryKitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * List every distinct label across this user\'s inventory.
   */
  async getInventoryLabelRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryLabelResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryLabelResponseFromJSON(jsonValue));
  }

  /**
   * List every distinct label across this user\'s inventory.
   */
  async getInventoryLabel(initOverrides?: RequestInit): Promise<GetInventoryLabelResponse> {
    const response = await this.getInventoryLabelRaw(initOverrides);
    return await response.value();
  }

  /**
   * What Print labels starts with when a print names no template or fields. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`.
   * The store\'s default label template and fields, and every template.
   */
  async getInventoryLabelPrintSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryLabelPrintSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels/print-settings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryLabelPrintSettingResponseFromJSON(jsonValue));
  }

  /**
   * What Print labels starts with when a print names no template or fields. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`.
   * The store\'s default label template and fields, and every template.
   */
  async getInventoryLabelPrintSetting(initOverrides?: RequestInit): Promise<GetInventoryLabelPrintSettingResponse> {
    const response = await this.getInventoryLabelPrintSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * List distinct labels with usage counts + colors.
   */
  async getInventoryLabelStatRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryLabelStatResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels/stats`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryLabelStatResponseFromJSON(jsonValue));
  }

  /**
   * List distinct labels with usage counts + colors.
   */
  async getInventoryLabelStat(initOverrides?: RequestInit): Promise<GetInventoryLabelStatResponse> {
    const response = await this.getInventoryLabelStatRaw(initOverrides);
    return await response.value();
  }

  /**
   * Cohort sell-through: of the items first listed in the window (default 30-60 days ago), the share sold within 30 days of listing, with n, immature items left out, and the change vs the previous window in percentage points (pp).
   */
  async getInventorySellThroughRaw(requestParameters: GetInventorySellThroughRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventorySellThroughResponse>> {
    const queryParameters: any = {};

    if (requestParameters.start !== undefined) {
      queryParameters['start'] = requestParameters.start;
    }

    if (requestParameters.end !== undefined) {
      queryParameters['end'] = requestParameters.end;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/sell-through`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventorySellThroughResponseFromJSON(jsonValue));
  }

  /**
   * Cohort sell-through: of the items first listed in the window (default 30-60 days ago), the share sold within 30 days of listing, with n, immature items left out, and the change vs the previous window in percentage points (pp).
   */
  async getInventorySellThrough(requestParameters: GetInventorySellThroughRequest = {}, initOverrides?: RequestInit): Promise<GetInventorySellThroughResponse> {
    const response = await this.getInventorySellThroughRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Check whether a SKU is already in use on this user\'s inventory.
   */
  async getInventorySkuExistRaw(requestParameters: GetInventorySkuExistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetListingSkuExistResponse>> {
    if (requestParameters.sku === null || requestParameters.sku === undefined) {
      throw new runtime.RequiredError('sku','Required parameter requestParameters.sku was null or undefined when calling getInventorySkuExist.');
    }

    const queryParameters: any = {};

    if (requestParameters.sku !== undefined) {
      queryParameters['sku'] = requestParameters.sku;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/sku-exists`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetListingSkuExistResponseFromJSON(jsonValue));
  }

  /**
   * Check whether a SKU is already in use on this user\'s inventory.
   */
  async getInventorySkuExist(requestParameters: GetInventorySkuExistRequest, initOverrides?: RequestInit): Promise<GetListingSkuExistResponse> {
    const response = await this.getInventorySkuExistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stale listings: active listings live at least `days` (60, 90 default, or 180) since they first went live, oldest first, each with days listed, likes and known shelf cost in cents (null when unknown); the page carries the cost tied up in the whole set and how many have no known cost.
   */
  async getInventoryStaleRaw(requestParameters: GetInventoryStaleRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryStaleResponse>> {
    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.pageSize !== undefined) {
      queryParameters['pageSize'] = requestParameters.pageSize;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/stale`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryStaleResponseFromJSON(jsonValue));
  }

  /**
   * Stale listings: active listings live at least `days` (60, 90 default, or 180) since they first went live, oldest first, each with days listed, likes and known shelf cost in cents (null when unknown); the page carries the cost tied up in the whole set and how many have no known cost.
   */
  async getInventoryStale(requestParameters: GetInventoryStaleRequest = {}, initOverrides?: RequestInit): Promise<GetInventoryStaleResponse> {
    const response = await this.getInventoryStaleRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One line per item (`unitId` null) with `expectedQty` (units the books expected in the scope when the count opened) and `countedQty`, plus one line per identified unit (`unitId` set, expected 1). `unexpected` lines were scanned here but are outside the scope: reported, never applied.
   * Get a stock count with its lines.
   */
  async getInventoryStockCountRaw(requestParameters: GetInventoryStockCountRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryStockCountResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInventoryStockCount.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/stock-counts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryStockCountResponseFromJSON(jsonValue));
  }

  /**
   * One line per item (`unitId` null) with `expectedQty` (units the books expected in the scope when the count opened) and `countedQty`, plus one line per identified unit (`unitId` set, expected 1). `unexpected` lines were scanned here but are outside the scope: reported, never applied.
   * Get a stock count with its lines.
   */
  async getInventoryStockCount(requestParameters: GetInventoryStockCountRequest, initOverrides?: RequestInit): Promise<GetInventoryStockCountResponse> {
    const response = await this.getInventoryStockCountRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Item lines worst first with `variance` (counted minus expected) and `kind`: missing, short, over, unexpected, uncounted or match; `missingUnits` lists identified units expected and not scanned; `totals` sums them. Applying the count moves each item by its variance.
   * Get what a stock count found against the books.
   */
  async getInventoryStockCountVarianceRaw(requestParameters: GetInventoryStockCountVarianceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryStockCountVarianceResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getInventoryStockCountVariance.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/stock-counts/{id}/variance`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryStockCountVarianceResponseFromJSON(jsonValue));
  }

  /**
   * Item lines worst first with `variance` (counted minus expected) and `kind`: missing, short, over, unexpected, uncounted or match; `missingUnits` lists identified units expected and not scanned; `totals` sums them. Applying the count moves each item by its variance.
   * Get what a stock count found against the books.
   */
  async getInventoryStockCountVariance(requestParameters: GetInventoryStockCountVarianceRequest, initOverrides?: RequestInit): Promise<GetInventoryStockCountVarianceResponse> {
    const response = await this.getInventoryStockCountVarianceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cost and listed value of unsold stock over time, oldest first (one point per nightly snapshot).
   */
  async getInventoryValueHistoryRaw(requestParameters: GetInventoryValueHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryValueHistoryResponse>> {
    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/value-history`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryValueHistoryResponseFromJSON(jsonValue));
  }

  /**
   * Cost and listed value of unsold stock over time, oldest first (one point per nightly snapshot).
   */
  async getInventoryValueHistory(requestParameters: GetInventoryValueHistoryRequest = {}, initOverrides?: RequestInit): Promise<GetInventoryValueHistoryResponse> {
    const response = await this.getInventoryValueHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The location, its `path` of codes from the root, its live `children`, the `items` whose location it is (with `quantity` and how many of their identified units sit elsewhere), the identified `units` placed there whose item lives elsewhere, and `fill` (used of capacity, null without a capacity). 404 for a location that is not yours.
   * Get what is stored in one inventory location.
   */
  async getLocationContentRaw(requestParameters: GetLocationContentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetLocationContentResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getLocationContent.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/locations/{id}/contents`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetLocationContentResponseFromJSON(jsonValue));
  }

  /**
   * The location, its `path` of codes from the root, its live `children`, the `items` whose location it is (with `quantity` and how many of their identified units sit elsewhere), the identified `units` placed there whose item lives elsewhere, and `fill` (used of capacity, null without a capacity). 404 for a location that is not yours.
   * Get what is stored in one inventory location.
   */
  async getLocationContent(requestParameters: GetLocationContentRequest, initOverrides?: RequestInit): Promise<GetLocationContentResponse> {
    const response = await this.getLocationContentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The Crossly World Main Stage right now: the live show (title, kind, host lineup), the stream on its big screen while a lineup host is on air, how many people are there (it holds 64 per copy and opens copies as it fills) and what is on next.
   */
  async getMainStageRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetMainStageResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/main-stage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetMainStageResponseFromJSON(jsonValue));
  }

  /**
   * The Crossly World Main Stage right now: the live show (title, kind, host lineup), the stream on its big screen while a lineup host is on air, how many people are there (it holds 64 per copy and opens copies as it fills) and what is on next.
   */
  async getMainStage(initOverrides?: RequestInit): Promise<GetMainStageResponse> {
    const response = await this.getMainStageRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World pets: every kind (cat, dog, slab bot) with whether you own it, when it was earned and the ways to earn it (a quest or a reputation level -- pets are never sold), plus the pet walking beside you and the one greeting visitors at your shop door.
   */
  async getPetMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetPetMineResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/pets/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetPetMineResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World pets: every kind (cat, dog, slab bot) with whether you own it, when it was earned and the ways to earn it (a quest or a reputation level -- pets are never sold), plus the pet walking beside you and the one greeting visitors at your shop door.
   */
  async getPetMine(initOverrides?: RequestInit): Promise<GetPetMineResponse> {
    const response = await this.getPetMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Somebody\'s public reputation levels by their storefront handle: the level on each track and their nameplate badge. 404 for an unknown handle.
   */
  async getReputationRaw(requestParameters: GetReputationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReputationResponse>> {
    if (requestParameters.profile === null || requestParameters.profile === undefined) {
      throw new runtime.RequiredError('profile','Required parameter requestParameters.profile was null or undefined when calling getReputation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/reputation/{profile}`.replace(`{${"profile"}}`, encodeURIComponent(String(requestParameters.profile))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReputationResponseFromJSON(jsonValue));
  }

  /**
   * Somebody\'s public reputation levels by their storefront handle: the level on each track and their nameplate badge. 404 for an unknown handle.
   */
  async getReputation(requestParameters: GetReputationRequest, initOverrides?: RequestInit): Promise<GetReputationResponse> {
    const response = await this.getReputationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World reputation: four tracks (trader, collector, seller, host) with points, level, what each level has unlocked and the next unlock, and how the points were earned (recency-weighted; a lost dispute or a failed authentication costs points). Earned from real activity only; nothing buys a level.
   */
  async getReputationMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetReputationMineResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/reputation/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetReputationMineResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World reputation: four tracks (trader, collector, seller, host) with points, level, what each level has unlocked and the next unlock, and how the points were earned (recency-weighted; a lost dispute or a failed authentication costs points). Earned from real activity only; nothing buys a level.
   */
  async getReputationMine(initOverrides?: RequestInit): Promise<GetReputationMineResponse> {
    const response = await this.getReputationMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each line is an existing item (`inventoryItemId`) or a new one (`newItem`, created on its first receipt), with `qty`, `unitCostCents`, `receivedQty`, its share of the shipping and `landedUnitCostCents`, the cost each unit is received at. `receipts` lists what came in, newest first.
   * Get a restock purchase order with its lines and receipts.
   */
  async getRestockOrderRaw(requestParameters: GetRestockOrderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetRestockOrderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getRestockOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetRestockOrderResponseFromJSON(jsonValue));
  }

  /**
   * Each line is an existing item (`inventoryItemId`) or a new one (`newItem`, created on its first receipt), with `qty`, `unitCostCents`, `receivedQty`, its share of the shipping and `landedUnitCostCents`, the cost each unit is received at. `receipts` lists what came in, newest first.
   * Get a restock purchase order with its lines and receipts.
   */
  async getRestockOrder(requestParameters: GetRestockOrderRequest, initOverrides?: RequestInit): Promise<GetRestockOrderResponse> {
    const response = await this.getRestockOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Resolves `<street>/<number>` to the shop\'s `publicSlug` and `name`. 404 when the plot is vacant or its shop is not public.
   * The shop at an address.
   */
  async getSpatialAddressRaw(requestParameters: GetSpatialAddressRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialAddressResponse>> {
    if (requestParameters.street === null || requestParameters.street === undefined) {
      throw new runtime.RequiredError('street','Required parameter requestParameters.street was null or undefined when calling getSpatialAddress.');
    }

    if (requestParameters.number === null || requestParameters.number === undefined) {
      throw new runtime.RequiredError('number','Required parameter requestParameters.number was null or undefined when calling getSpatialAddress.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/address/{street}/{number}`.replace(`{${"street"}}`, encodeURIComponent(String(requestParameters.street))).replace(`{${"number"}}`, encodeURIComponent(String(requestParameters.number))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialAddressResponseFromJSON(jsonValue));
  }

  /**
   * Resolves `<street>/<number>` to the shop\'s `publicSlug` and `name`. 404 when the plot is vacant or its shop is not public.
   * The shop at an address.
   */
  async getSpatialAddress(requestParameters: GetSpatialAddressRequest, initOverrides?: RequestInit): Promise<GetSpatialAddressResponse> {
    const response = await this.getSpatialAddressRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The bridge between the public room directory and this auction surface: /api/v1/spatial/public hands out SLUGS, while everything else here is keyed by scene id, and the two are deliberately not interchangeable. Resolves `public` rooms ONLY — an `unlisted` room is a bearer link, and crowd-shaped features stay off in those — so a slug that works on /api/v1/spatial/public/{slug} may still answer 404 here. The reply carries the `sceneId` you then pass to the room state, lots and bid endpoints. Same reading rules as the room state: amounts in CENTS, `minimumNextBidCents` rather than your own arithmetic, no reserve amount.
   * A shared saleroom, opened by its public share handle.
   */
  async getSpatialAuctionPublicRaw(requestParameters: GetSpatialAuctionPublicRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialAuctionPublicResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getSpatialAuctionPublic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/auction/public/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialAuctionPublicResponseFromJSON(jsonValue));
  }

  /**
   * The bridge between the public room directory and this auction surface: /api/v1/spatial/public hands out SLUGS, while everything else here is keyed by scene id, and the two are deliberately not interchangeable. Resolves `public` rooms ONLY — an `unlisted` room is a bearer link, and crowd-shaped features stay off in those — so a slug that works on /api/v1/spatial/public/{slug} may still answer 404 here. The reply carries the `sceneId` you then pass to the room state, lots and bid endpoints. Same reading rules as the room state: amounts in CENTS, `minimumNextBidCents` rather than your own arithmetic, no reserve amount.
   * A shared saleroom, opened by its public share handle.
   */
  async getSpatialAuctionPublic(requestParameters: GetSpatialAuctionPublicRequest, initOverrides?: RequestInit): Promise<GetSpatialAuctionPublicResponse> {
    const response = await this.getSpatialAuctionPublicRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Serves whoever may ENTER the room, not only its owner — a saleroom restricted to the host would leave every visitor polling a 404 while standing in it. `hosting: false` with a null `auction` is a described empty answer, not an error. READ `currentLot.minimumNextBidCents`, never `currentBidCents + bidIncrementCents`: the first bid on a lot is floored at the START price rather than start + step, so deriving it locally raises the entry price on any lot with a real increment. All amounts are CENTS. `reserveMet` says whether the seller\'s floor has been cleared; the floor ITSELF is never published, because a crowd that can read it bids to it and stops. `serverTime` is this server\'s clock, handed over so you can age the session without trusting your own — there is no per-lot deadline to report, because a lot closes when a human drops the hammer and not when a timer expires. A room you may not enter answers 404, the same as one that does not exist.
   * What the rostrum says in this room, right now.
   */
  async getSpatialAuctionRoomRaw(requestParameters: GetSpatialAuctionRoomRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialAuctionRoomResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling getSpatialAuctionRoom.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/auction/rooms/{sceneId}`.replace(`{${"sceneId"}}`, encodeURIComponent(String(requestParameters.sceneId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialAuctionRoomResponseFromJSON(jsonValue));
  }

  /**
   * Serves whoever may ENTER the room, not only its owner — a saleroom restricted to the host would leave every visitor polling a 404 while standing in it. `hosting: false` with a null `auction` is a described empty answer, not an error. READ `currentLot.minimumNextBidCents`, never `currentBidCents + bidIncrementCents`: the first bid on a lot is floored at the START price rather than start + step, so deriving it locally raises the entry price on any lot with a real increment. All amounts are CENTS. `reserveMet` says whether the seller\'s floor has been cleared; the floor ITSELF is never published, because a crowd that can read it bids to it and stops. `serverTime` is this server\'s clock, handed over so you can age the session without trusting your own — there is no per-lot deadline to report, because a lot closes when a human drops the hammer and not when a timer expires. A room you may not enter answers 404, the same as one that does not exist.
   * What the rostrum says in this room, right now.
   */
  async getSpatialAuctionRoom(requestParameters: GetSpatialAuctionRoomRequest, initOverrides?: RequestInit): Promise<GetSpatialAuctionRoomResponse> {
    const response = await this.getSpatialAuctionRoomRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World emotes: every emote pack (unlocked or not, with the quest that unlocks it), your 8-slot emote wheel as stored and as it shows (labels, locks, ready dots), and the moments earned and not yet played.
   */
  async getSpatialEmoteRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialEmoteResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/emotes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialEmoteResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World emotes: every emote pack (unlocked or not, with the quest that unlocks it), your 8-slot emote wheel as stored and as it shows (labels, locks, ready dots), and the moments earned and not yet played.
   */
  async getSpatialEmote(initOverrides?: RequestInit): Promise<GetSpatialEmoteResponse> {
    const response = await this.getSpatialEmoteRaw(initOverrides);
    return await response.value();
  }

  /**
   * Owner-only, and 404 for a room this account does not own — the same answer a room that does not exist gives, so this cannot be used to discover scene ids. `config: null` means the room has never had an employee configured, which is different from one that exists and is switched off (`enabled: false`). THE SIGNING SECRET IS NEVER RETURNED, here or anywhere else. It is encrypted at rest and handed back in plaintext exactly once, in the response to the PUT that minted it; `hasAgentSecret` is the only thing any read path will say about it, and re-reading it is impossible by construction rather than by omission. `suspendedAt` non-null means the employee is off the floor because a charge was refused — `suspendedReason` says which — and saving the config again clears it. `brainKind` is idle (stands there), rules (the list in `rules`, evaluated in order, first match wins) or agent (your own endpoint decides).
   * How the shop employee in one of your rooms is configured.
   */
  async getSpatialEmployeeConfigRaw(requestParameters: GetSpatialEmployeeConfigRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialEmployeeConfigResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling getSpatialEmployeeConfig.');
    }

    const queryParameters: any = {};

    if (requestParameters.sceneId !== undefined) {
      queryParameters['sceneId'] = requestParameters.sceneId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/employee/config`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialEmployeeConfigResponseFromJSON(jsonValue));
  }

  /**
   * Owner-only, and 404 for a room this account does not own — the same answer a room that does not exist gives, so this cannot be used to discover scene ids. `config: null` means the room has never had an employee configured, which is different from one that exists and is switched off (`enabled: false`). THE SIGNING SECRET IS NEVER RETURNED, here or anywhere else. It is encrypted at rest and handed back in plaintext exactly once, in the response to the PUT that minted it; `hasAgentSecret` is the only thing any read path will say about it, and re-reading it is impossible by construction rather than by omission. `suspendedAt` non-null means the employee is off the floor because a charge was refused — `suspendedReason` says which — and saving the config again clears it. `brainKind` is idle (stands there), rules (the list in `rules`, evaluated in order, first match wins) or agent (your own endpoint decides).
   * How the shop employee in one of your rooms is configured.
   */
  async getSpatialEmployeeConfig(requestParameters: GetSpatialEmployeeConfigRequest, initOverrides?: RequestInit): Promise<GetSpatialEmployeeConfigResponse> {
    const response = await this.getSpatialEmployeeConfigRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your Crossly World party: party is null when you are in none, else its id, leader and up to 8 members (each with the place and copy they are in right now, or null), plus the invites it has out. invites lists the invites waiting for you.
   */
  async getSpatialPartyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialPartyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/party`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialPartyResponseFromJSON(jsonValue));
  }

  /**
   * Your Crossly World party: party is null when you are in none, else its id, leader and up to 8 members (each with the place and copy they are in right now, or null), plus the invites it has out. invites lists the invites waiting for you.
   */
  async getSpatialParty(initOverrides?: RequestInit): Promise<GetSpatialPartyResponse> {
    const response = await this.getSpatialPartyRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each deed with its address, price, weekly maintenance, `paidThrough`, `status` (active, grace, delinquent — a delinquent owner cannot collect rent; past three weeks late a deed is foreclosed) and any lease; plus the leases you rent as a tenant.
   * Your plots and tenancies.
   */
  async getSpatialPropertyRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialPropertyResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/property`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialPropertyResponseFromJSON(jsonValue));
  }

  /**
   * Each deed with its address, price, weekly maintenance, `paidThrough`, `status` (active, grace, delinquent — a delinquent owner cannot collect rent; past three weeks late a deed is foreclosed) and any lease; plus the leases you rent as a tenant.
   * Your plots and tenancies.
   */
  async getSpatialProperty(initOverrides?: RequestInit): Promise<GetSpatialPropertyResponse> {
    const response = await this.getSpatialPropertyRaw(initOverrides);
    return await response.value();
  }

  /**
   * The room behind a share link: container geometry in METRES matching the real physical object, the solved arrangement, and one row per object on the shelves. REDACTED relative to the owner\'s view — no cost, no storage location, no listing status — so do not expect the fields /v1/spatial/scenes/{id} returns. Each placement carries `pinned`: true means a HUMAN put it there and it will not move; false means a layout SOLVER chose, and it may choose differently once the stock changes, so an unpinned placement is never a statement about where something physically is. `solved.overflow` lists what did not fit — a non-empty array means the room is INCOMPLETE and `stats.itemCount` exceeds what is on screen. Resolves rooms shared as `unlisted` as well as `public`: holding the link is the permission.
   * A shared room, as a visitor sees it.
   */
  async getSpatialPublicRaw(requestParameters: GetSpatialPublicRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialPublicResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getSpatialPublic.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/public/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialPublicResponseFromJSON(jsonValue));
  }

  /**
   * The room behind a share link: container geometry in METRES matching the real physical object, the solved arrangement, and one row per object on the shelves. REDACTED relative to the owner\'s view — no cost, no storage location, no listing status — so do not expect the fields /v1/spatial/scenes/{id} returns. Each placement carries `pinned`: true means a HUMAN put it there and it will not move; false means a layout SOLVER chose, and it may choose differently once the stock changes, so an unpinned placement is never a statement about where something physically is. `solved.overflow` lists what did not fit — a non-empty array means the room is INCOMPLETE and `stats.itemCount` exceeds what is on screen. Resolves rooms shared as `unlisted` as well as `public`: holding the link is the permission.
   * A shared room, as a visitor sees it.
   */
  async getSpatialPublic(requestParameters: GetSpatialPublicRequest, initOverrides?: RequestInit): Promise<GetSpatialPublicResponse> {
    const response = await this.getSpatialPublicRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Returns the space profile (container geometry in METRES, matching the real physical object), the solved placements, and the items. Placements carry a `pinned` flag: true means a human put it there and the layout solver will not move it; false means the solver chose, and it may choose differently once the stock changes. `overflow` lists anything that did not fit — it is reported, never silently dropped.
   * A solved room: every item, where it sits, and why.
   */
  async getSpatialSceneRaw(requestParameters: GetSpatialSceneRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialSceneResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSpatialScene.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/scenes/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialSceneResponseFromJSON(jsonValue));
  }

  /**
   * Returns the space profile (container geometry in METRES, matching the real physical object), the solved placements, and the items. Placements carry a `pinned` flag: true means a human put it there and the layout solver will not move it; false means the solver chose, and it may choose differently once the stock changes. `overflow` lists anything that did not fit — it is reported, never silently dropped.
   * A solved room: every item, where it sits, and why.
   */
  async getSpatialScene(requestParameters: GetSpatialSceneRequest, initOverrides?: RequestInit): Promise<GetSpatialSceneResponse> {
    const response = await this.getSpatialSceneRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * For a room of kind `warehouse`. Racks are your own storage units (pallet racks, shelving, garment rails, floor totes) with their location `code` (the one written to each item\'s storage location when stock is placed), a floor position in METRES, and `capacity` / `stocked` / `fill`. `positioned: false` means you never stood the rack anywhere and it was laid out for you. Each rack lists the items on it with the full code of the level or bin they sit in. A non-warehouse room is a 400.
   * A warehouse room: your racks, where they stand, and what is on each.
   */
  async getSpatialSceneWarehouseRaw(requestParameters: GetSpatialSceneWarehouseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialSceneWarehouseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getSpatialSceneWarehouse.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/scenes/{id}/warehouse`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialSceneWarehouseResponseFromJSON(jsonValue));
  }

  /**
   * For a room of kind `warehouse`. Racks are your own storage units (pallet racks, shelving, garment rails, floor totes) with their location `code` (the one written to each item\'s storage location when stock is placed), a floor position in METRES, and `capacity` / `stocked` / `fill`. `positioned: false` means you never stood the rack anywhere and it was laid out for you. Each rack lists the items on it with the full code of the level or bin they sit in. A non-warehouse room is a 400.
   * A warehouse room: your racks, where they stand, and what is on each.
   */
  async getSpatialSceneWarehouse(requestParameters: GetSpatialSceneWarehouseRequest, initOverrides?: RequestInit): Promise<GetSpatialSceneWarehouseResponse> {
    const response = await this.getSpatialSceneWarehouseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Staff are people holding a `staff` grant on your shop (invite them through the room-sharing flow). They may arrange the shop and move its stock, nothing else. `wageWeeklyCents` is paid by you in CBX; `pending` is an invite not yet accepted.
   * Your shop\'s staff and their wages.
   */
  async getSpatialShopStaffRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialShopStaffResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/shop/staff`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialShopStaffResponseFromJSON(jsonValue));
  }

  /**
   * Staff are people holding a `staff` grant on your shop (invite them through the room-sharing flow). They may arrange the shop and move its stock, nothing else. `wageWeeklyCents` is paid by you in CBX; `pending` is an invite not yet accepted.
   * Your shop\'s staff and their wages.
   */
  async getSpatialShopStaff(initOverrides?: RequestInit): Promise<GetSpatialShopStaffResponse> {
    const response = await this.getSpatialShopStaffRaw(initOverrides);
    return await response.value();
  }

  /**
   * Plots in order from the entrance. Each has its `index` (0-based), house `number` (1-based), `address` (`<street>/<number>`, stable for as long as the shop stands there) and `label` (\"12 Main Street\"). `shop` is the open shop\'s directory entry, or null for a vacant plot; `shuttered: true` is a plot whose shop is not public right now — it keeps its address. `reserved` plots are newcomer plots: occupiable, never sold or leased. Each open shop\'s plot carries `life`: `soldToday` (the seller\'s sales today, America/New_York) and `window` (up to three live listings: listingId, slug, title, priceCents, imageUrl). The street carries `life.billboards` (promoted listings, paid per sale, then Crossly house ads) and `life.buskers` (shop owners on it who are live now).
   * A street: every plot and the shop open on each.
   */
  async getSpatialStreetRaw(requestParameters: GetSpatialStreetRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getSpatialStreet.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/{slug}`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetResponseFromJSON(jsonValue));
  }

  /**
   * Plots in order from the entrance. Each has its `index` (0-based), house `number` (1-based), `address` (`<street>/<number>`, stable for as long as the shop stands there) and `label` (\"12 Main Street\"). `shop` is the open shop\'s directory entry, or null for a vacant plot; `shuttered: true` is a plot whose shop is not public right now — it keeps its address. `reserved` plots are newcomer plots: occupiable, never sold or leased. Each open shop\'s plot carries `life`: `soldToday` (the seller\'s sales today, America/New_York) and `window` (up to three live listings: listingId, slug, title, priceCents, imageUrl). The street carries `life.billboards` (promoted listings, paid per sale, then Crossly house ads) and `life.buskers` (shop owners on it who are live now).
   * A street: every plot and the shop open on each.
   */
  async getSpatialStreet(requestParameters: GetSpatialStreetRequest, initOverrides?: RequestInit): Promise<GetSpatialStreetResponse> {
    const response = await this.getSpatialStreetRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The founding premium `priceCents` (paid in CBX at spot, from EARNED balance), weekly upkeep `maintenanceWeeklyCents`, `includedWeeks` of upkeep included, `plots` on a founded street, `maxPerOwner`, the `admissions` an owner may pick (open | apply | invite), `cbx` {open, reason} -- closed until mint -- and, for the token owner, `refusal`: why they cannot ask yet (no public shop, already holding a street), or null.
   * What founding a street costs.
   */
  async getSpatialStreetFoundingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetFoundingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/founding`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetFoundingResponseFromJSON(jsonValue));
  }

  /**
   * The founding premium `priceCents` (paid in CBX at spot, from EARNED balance), weekly upkeep `maintenanceWeeklyCents`, `includedWeeks` of upkeep included, `plots` on a founded street, `maxPerOwner`, the `admissions` an owner may pick (open | apply | invite), `cbx` {open, reason} -- closed until mint -- and, for the token owner, `refusal`: why they cannot ask yet (no public shop, already holding a street), or null.
   * What founding a street costs.
   */
  async getSpatialStreetFounding(initOverrides?: RequestInit): Promise<GetSpatialStreetFoundingResponse> {
    const response = await this.getSpatialStreetFoundingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Price in CENTS (paid in CBX at spot), weekly maintenance in cents, weeks included with a purchase, and whether it can be bought now. Newcomer plots (1-2) are never sold.
   * What a plot costs.
   */
  async getSpatialStreetPlotQuoteRaw(requestParameters: GetSpatialStreetPlotQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetSpatialStreetPlotQuoteResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getSpatialStreetPlotQuote.');
    }

    if (requestParameters.number === null || requestParameters.number === undefined) {
      throw new runtime.RequiredError('number','Required parameter requestParameters.number was null or undefined when calling getSpatialStreetPlotQuote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/{slug}/plots/{number}/quote`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))).replace(`{${"number"}}`, encodeURIComponent(String(requestParameters.number))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetSpatialStreetPlotQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Price in CENTS (paid in CBX at spot), weekly maintenance in cents, weeks included with a purchase, and whether it can be bought now. Newcomer plots (1-2) are never sold.
   * What a plot costs.
   */
  async getSpatialStreetPlotQuote(requestParameters: GetSpatialStreetPlotQuoteRequest, initOverrides?: RequestInit): Promise<GetSpatialStreetPlotQuoteResponse> {
    const response = await this.getSpatialStreetPlotQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Crossly World\'s pulse, aggregated with no people in it: the public world shops that made a sale today (slugs only -- never counts, amounts or buyers), the times the world\'s shops passed each sales milestone today (each fires a fireworks show), and what Crossly Cares took in this month against the Commons fountain\'s mark.
   */
  async getWorldPulseRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldPulseResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/pulse`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldPulseResponseFromJSON(jsonValue));
  }

  /**
   * Crossly World\'s pulse, aggregated with no people in it: the public world shops that made a sale today (slugs only -- never counts, amounts or buyers), the times the world\'s shops passed each sales milestone today (each fires a fireworks show), and what Crossly Cares took in this month against the Commons fountain\'s mark.
   */
  async getWorldPulse(initOverrides?: RequestInit): Promise<GetWorldPulseResponse> {
    const response = await this.getWorldPulseRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your room\'s funnel over the last `days` (1-35, default 30): visitors (people, once a day), looks, items opened, checkouts started from the room, paid sales and revenueCents. Sales count only lines the room itself put in a cart.
   */
  async getWorldRoomFunnelRaw(requestParameters: GetWorldRoomFunnelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldRoomFunnelResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling getWorldRoomFunnel.');
    }

    const queryParameters: any = {};

    if (requestParameters.days !== undefined) {
      queryParameters['days'] = requestParameters.days;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/rooms/{sceneId}/funnel`.replace(`{${"sceneId"}}`, encodeURIComponent(String(requestParameters.sceneId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldRoomFunnelResponseFromJSON(jsonValue));
  }

  /**
   * Your room\'s funnel over the last `days` (1-35, default 30): visitors (people, once a day), looks, items opened, checkouts started from the room, paid sales and revenueCents. Sales count only lines the room itself put in a cart.
   */
  async getWorldRoomFunnel(requestParameters: GetWorldRoomFunnelRequest, initOverrides?: RequestInit): Promise<GetWorldRoomFunnelResponse> {
    const response = await this.getWorldRoomFunnelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Where a Crossly listing sits on a shelf in a public room right now (roomSlug, roomName, itemId), or data:null when it is in no room.
   */
  async getWorldShelfRaw(requestParameters: GetWorldShelfRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldShelfResponse>> {
    if (requestParameters.listingSlug === null || requestParameters.listingSlug === undefined) {
      throw new runtime.RequiredError('listingSlug','Required parameter requestParameters.listingSlug was null or undefined when calling getWorldShelf.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/shelf/{listingSlug}`.replace(`{${"listingSlug"}}`, encodeURIComponent(String(requestParameters.listingSlug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldShelfResponseFromJSON(jsonValue));
  }

  /**
   * Where a Crossly listing sits on a shelf in a public room right now (roomSlug, roomName, itemId), or data:null when it is in no room.
   */
  async getWorldShelf(requestParameters: GetWorldShelfRequest, initOverrides?: RequestInit): Promise<GetWorldShelfResponse> {
    const response = await this.getWorldShelfRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The cheapest copy of a catalogue piece for sale on Crossly now, matched by the catalogue id (listingSlug, priceCents, and the room and item when it stands on a shelf), or data:null.
   */
  async getWorldSkusCheapestRaw(requestParameters: GetWorldSkusCheapestRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWorldSkusCheapestResponse>> {
    if (requestParameters.skuId === null || requestParameters.skuId === undefined) {
      throw new runtime.RequiredError('skuId','Required parameter requestParameters.skuId was null or undefined when calling getWorldSkusCheapest.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/skus/{skuId}/cheapest`.replace(`{${"skuId"}}`, encodeURIComponent(String(requestParameters.skuId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWorldSkusCheapestResponseFromJSON(jsonValue));
  }

  /**
   * The cheapest copy of a catalogue piece for sale on Crossly now, matched by the catalogue id (listingSlug, priceCents, and the room and item when it stands on a shelf), or data:null.
   */
  async getWorldSkusCheapest(requestParameters: GetWorldSkusCheapestRequest, initOverrides?: RequestInit): Promise<GetWorldSkusCheapestResponse> {
    const response = await this.getWorldSkusCheapestRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Pending catalog-match suggestions: inventory items that look like a catalog product, awaiting your confirm.
   */
  async listCatalogMatchesRaw(requestParameters: ListCatalogMatchesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListCatalogMatchesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = (requestParameters.before as any).toISOString();
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/catalog-matches`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListCatalogMatchesResponseFromJSON(jsonValue));
  }

  /**
   * Pending catalog-match suggestions: inventory items that look like a catalog product, awaiting your confirm.
   */
  async listCatalogMatches(requestParameters: ListCatalogMatchesRequest = {}, initOverrides?: RequestInit): Promise<ListCatalogMatchesResponse> {
    const response = await this.listCatalogMatchesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live and upcoming Crossly World festivals, soonest first: a weekend when every street wears one decor and the festival quest line (limited pins) counts. meta.live is the festival on now, if any.
   */
  async listFestivalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListFestivalsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/festivals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListFestivalsResponseFromJSON(jsonValue));
  }

  /**
   * Live and upcoming Crossly World festivals, soonest first: a weekend when every street wears one decor and the festival quest line (limited pins) counts. meta.live is the festival on now, if any.
   */
  async listFestivals(initOverrides?: RequestInit): Promise<ListFestivalsResponse> {
    const response = await this.listFestivalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Pack breaks staged on shop stages in Crossly World, live first then soonest: the break, its shop, start time, spots (taken or not, buyer masked), hits revealed so far, and buyUrl -- the break\'s page on crossly.net, the only place a spot is bought (null once every spot has sold).
   */
  async listGameBreakUpcomingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGameBreakUpcomingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/breaks/upcoming`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGameBreakUpcomingResponseFromJSON(jsonValue));
  }

  /**
   * Pack breaks staged on shop stages in Crossly World, live first then soonest: the break, its shop, start time, spots (taken or not, buyer masked), hits revealed so far, and buyUrl -- the break\'s page on crossly.net, the only place a spot is bought (null once every spot has sold).
   */
  async listGameBreakUpcoming(initOverrides?: RequestInit): Promise<ListGameBreakUpcomingResponse> {
    const response = await this.listGameBreakUpcomingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your scavenger hunts (spec WD6: made from Branding events, built in Crossly World), newest first: title, place slug, the event it belongs to (eventId), your discount code if it rewards one, whether it is a draft (not yet built and published), live or ended, its coins, and how many people finished.
   */
  async listGameHuntMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGameHuntMineResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/hunts/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGameHuntMineResponseFromJSON(jsonValue));
  }

  /**
   * Your scavenger hunts (spec WD6: made from Branding events, built in Crossly World), newest first: title, place slug, the event it belongs to (eventId), your discount code if it rewards one, whether it is a draft (not yet built and published), live or ended, its coins, and how many people finished.
   */
  async listGameHuntMine(initOverrides?: RequestInit): Promise<ListGameHuntMineResponse> {
    const response = await this.listGameHuntMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Scavenger hunts running now in Crossly World shops and pop-up stalls, ending soonest first: title, shop (name and slug -- for a hunt at a stall, the street slug, with stall.bookingId set), how many tokens, what finishing unlocks (\"10% off\" -- never the code), when it ends and how many people have finished. Optional place filters to one shop or street slug.
   */
  async listGameHuntsRaw(requestParameters: ListGameHuntsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGameHuntsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.place !== undefined) {
      queryParameters['place'] = requestParameters.place;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/hunts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGameHuntsResponseFromJSON(jsonValue));
  }

  /**
   * Scavenger hunts running now in Crossly World shops and pop-up stalls, ending soonest first: title, shop (name and slug -- for a hunt at a stall, the street slug, with stall.bookingId set), how many tokens, what finishing unlocks (\"10% off\" -- never the code), when it ends and how many people have finished. Optional place filters to one shop or street slug.
   */
  async listGameHunts(requestParameters: ListGameHuntsRequest = {}, initOverrides?: RequestInit): Promise<ListGameHuntsResponse> {
    const response = await this.listGameHuntsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your market-game results, newest first: game (price_guess, price_guess_solo, hunt, speed_trade, break_host), the round/hunt/trade/break id, score, whether you won, Bucks prize in cents (0 while prizes are pins only) and detail. meta.unlocks lists the hunt coupons you earned (with their codes); meta.hits the break hits pulled for spots you bought, with the order each ships with.
   */
  async listGameResultMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListGameResultMineResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/games/results/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListGameResultMineResponseFromJSON(jsonValue));
  }

  /**
   * Your market-game results, newest first: game (price_guess, price_guess_solo, hunt, speed_trade, break_host), the round/hunt/trade/break id, score, whether you won, Bucks prize in cents (0 while prizes are pins only) and detail. meta.unlocks lists the hunt coupons you earned (with their codes); meta.hits the break hits pulled for spots you bought, with the order each ships with.
   */
  async listGameResultMine(initOverrides?: RequestInit): Promise<ListGameResultMineResponse> {
    const response = await this.listGameResultMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your co-builders: friends you let rearrange your home in the world (move, turn, take out your things, add free furniture; never your bought pieces). Each: userId, name, friends (false once the friendship ended: listed but powerless).
   */
  async listHomeMineBuildersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListHomeMineBuildersResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/homes/mine/builders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListHomeMineBuildersResponseFromJSON(jsonValue));
  }

  /**
   * Your co-builders: friends you let rearrange your home in the world (move, turn, take out your things, add free furniture; never your bought pieces). Each: userId, name, friends (false once the friendship ended: listed but powerless).
   */
  async listHomeMineBuilders(initOverrides?: RequestInit): Promise<ListHomeMineBuildersResponse> {
    const response = await this.listHomeMineBuildersRaw(initOverrides);
    return await response.value();
  }

  /**
   * Home of the week: open homes by how many different people signed their guestbook in the last 7 days, most first.
   */
  async listHomeOfTheWeekRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListHomeOfTheWeekResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/homes/of-the-week`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListHomeOfTheWeekResponseFromJSON(jsonValue));
  }

  /**
   * Home of the week: open homes by how many different people signed their guestbook in the last 7 days, most first.
   */
  async listHomeOfTheWeek(initOverrides?: RequestInit): Promise<ListHomeOfTheWeekResponse> {
    const response = await this.listHomeOfTheWeekRaw(initOverrides);
    return await response.value();
  }

  /**
   * List inventory items.
   */
  async listInventoryRaw(requestParameters: ListInventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.search !== undefined) {
      queryParameters['search'] = requestParameters.search;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.platforms !== undefined) {
      queryParameters['platforms'] = requestParameters.platforms;
    }

    if (requestParameters.platformMode !== undefined) {
      queryParameters['platformMode'] = requestParameters.platformMode;
    }

    if (requestParameters.kits !== undefined) {
      queryParameters['kits'] = requestParameters.kits;
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
    }

    if (requestParameters.sku !== undefined) {
      queryParameters['sku'] = requestParameters.sku;
    }

    if (requestParameters.updatedSince !== undefined) {
      queryParameters['updatedSince'] = (requestParameters.updatedSince as any).toISOString();
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryResponseFromJSON(jsonValue));
  }

  /**
   * List inventory items.
   */
  async listInventory(requestParameters: ListInventoryRequest = {}, initOverrides?: RequestInit): Promise<ListInventoryResponse> {
    const response = await this.listInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Activity log for an inventory item (created/sold/edited/etc.).
   */
  async listInventoryActivityRaw(requestParameters: ListInventoryActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryActivityResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listInventoryActivity.');
    }

    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/activity`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryActivityResponseFromJSON(jsonValue));
  }

  /**
   * Activity log for an inventory item (created/sold/edited/etc.).
   */
  async listInventoryActivity(requestParameters: ListInventoryActivityRequest, initOverrides?: RequestInit): Promise<ListInventoryActivityResponse> {
    const response = await this.listInventoryActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every stock move newest first: `delta` with `quantityBefore` / `quantityAfter`, `reason` (received, recount, damaged, lost, found, written_off, returned, sold, reserved, released, transfer, correction; null when the move predates reasons and none can be derived), `note`, `actorUserId` and `writeOffCents` (lost / written off at cost, the amount Books posts). Filter with `reason`, `from` / `to` (UTC days, YYYY-MM-DD, inclusive) and `itemId`. Pages by keyset: pass `meta.nextBefore` as `before`; absent on the last page.
   * List stock adjustments (the adjustments ledger).
   */
  async listInventoryAdjustmentsRaw(requestParameters: ListInventoryAdjustmentsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryAdjustmentsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.reason !== undefined) {
      queryParameters['reason'] = requestParameters.reason;
    }

    if (requestParameters.from !== undefined) {
      queryParameters['from'] = requestParameters.from;
    }

    if (requestParameters.to !== undefined) {
      queryParameters['to'] = requestParameters.to;
    }

    if (requestParameters.itemId !== undefined) {
      queryParameters['itemId'] = requestParameters.itemId;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.before !== undefined) {
      queryParameters['before'] = requestParameters.before;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/adjustments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryAdjustmentsResponseFromJSON(jsonValue));
  }

  /**
   * Every stock move newest first: `delta` with `quantityBefore` / `quantityAfter`, `reason` (received, recount, damaged, lost, found, written_off, returned, sold, reserved, released, transfer, correction; null when the move predates reasons and none can be derived), `note`, `actorUserId` and `writeOffCents` (lost / written off at cost, the amount Books posts). Filter with `reason`, `from` / `to` (UTC days, YYYY-MM-DD, inclusive) and `itemId`. Pages by keyset: pass `meta.nextBefore` as `before`; absent on the last page.
   * List stock adjustments (the adjustments ledger).
   */
  async listInventoryAdjustments(requestParameters: ListInventoryAdjustmentsRequest = {}, initOverrides?: RequestInit): Promise<ListInventoryAdjustmentsResponse> {
    const response = await this.listInventoryAdjustmentsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `held_but_listed`: every unit of an item is held for a program while a marketplace listing is still live. `expired_hold_unreleased`: a hold ran past its expiry and still keeps its units off sale.
   * List the stock problems the holds ledger finds.
   */
  async listInventoryHoldIssuesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryHoldIssuesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/holds/issues`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryHoldIssuesResponseFromJSON(jsonValue));
  }

  /**
   * `held_but_listed`: every unit of an item is held for a program while a marketplace listing is still live. `expired_hold_unreleased`: a hold ran past its expiry and still keeps its units off sale.
   * List the stock problems the holds ledger finds.
   */
  async listInventoryHoldIssues(initOverrides?: RequestInit): Promise<ListInventoryHoldIssuesResponse> {
    const response = await this.listInventoryHoldIssuesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each hold names the program that set units aside (`sourceKind`: wholesale_quote, rental_booking, live_lineup, cart, vault_submission, consignment, manual), its record (`sourceId`), how many units and until when. `state` is `active`, `lapsed` (past its expiry, not released yet) or `released`. Holds in force by default; `history=true` adds released ones.
   * List the holds on an inventory item.
   */
  async listInventoryHoldsRaw(requestParameters: ListInventoryHoldsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryHoldsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listInventoryHolds.');
    }

    const queryParameters: any = {};

    if (requestParameters.history !== undefined) {
      queryParameters['history'] = requestParameters.history;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/holds`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryHoldsResponseFromJSON(jsonValue));
  }

  /**
   * Each hold names the program that set units aside (`sourceKind`: wholesale_quote, rental_booking, live_lineup, cart, vault_submission, consignment, manual), its record (`sourceId`), how many units and until when. `state` is `active`, `lapsed` (past its expiry, not released yet) or `released`. Holds in force by default; `history=true` adds released ones.
   * List the holds on an inventory item.
   */
  async listInventoryHolds(requestParameters: ListInventoryHoldsRequest, initOverrides?: RequestInit): Promise<ListInventoryHoldsResponse> {
    const response = await this.listInventoryHoldsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Filter inventory → return matching id list.
   */
  async listInventoryIdsRaw(requestParameters: ListInventoryIdsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListListingIdsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.search !== undefined) {
      queryParameters['search'] = requestParameters.search;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.platform !== undefined) {
      queryParameters['platform'] = requestParameters.platform;
    }

    if (requestParameters.labels !== undefined) {
      queryParameters['labels'] = requestParameters.labels;
    }

    if (requestParameters.kind !== undefined) {
      queryParameters['kind'] = requestParameters.kind;
    }

    if (requestParameters.assignee !== undefined) {
      queryParameters['assignee'] = requestParameters.assignee;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/ids`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListListingIdsResponseFromJSON(jsonValue));
  }

  /**
   * Filter inventory → return matching id list.
   */
  async listInventoryIds(requestParameters: ListInventoryIdsRequest = {}, initOverrides?: RequestInit): Promise<ListListingIdsResponse> {
    const response = await this.listInventoryIdsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Items whose `available` stock is at or below their `reorderPoint`, most urgent first (fewest `daysOfCover`, then furthest below the point). `suggestedQty` is `parLevel` minus available (null without a par level), `sold30d` / `dailyVelocity` count live sales of the last 30 days, `lastCostCents` is the unit cost of goods and `preferredSupplier` who the seller reorders from. `meta.total` is every due item; `limit` (1-500, default 100) caps the page.
   * List items due a restock (at or below their reorder point).
   */
  async listInventoryReorderRaw(requestParameters: ListInventoryReorderRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryReorderResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/reorder`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryReorderResponseFromJSON(jsonValue));
  }

  /**
   * Items whose `available` stock is at or below their `reorderPoint`, most urgent first (fewest `daysOfCover`, then furthest below the point). `suggestedQty` is `parLevel` minus available (null without a par level), `sold30d` / `dailyVelocity` count live sales of the last 30 days, `lastCostCents` is the unit cost of goods and `preferredSupplier` who the seller reorders from. `meta.total` is every due item; `limit` (1-500, default 100) caps the page.
   * List items due a restock (at or below their reorder point).
   */
  async listInventoryReorder(requestParameters: ListInventoryReorderRequest = {}, initOverrides?: RequestInit): Promise<ListInventoryReorderResponse> {
    const response = await this.listInventoryReorderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Cycle counts of one location, one label or the whole store, newest first. `status` is `open` (scanning), `reviewing`, `applied` or `cancelled`. `itemLines` is how many items the count covers and `countedLines` how many of them were scanned or typed so far.
   * List stock counts.
   */
  async listInventoryStockCountsRaw(requestParameters: ListInventoryStockCountsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryStockCountsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/stock-counts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryStockCountsResponseFromJSON(jsonValue));
  }

  /**
   * Cycle counts of one location, one label or the whole store, newest first. `status` is `open` (scanning), `reviewing`, `applied` or `cancelled`. `itemLines` is how many items the count covers and `countedLines` how many of them were scanned or typed so far.
   * List stock counts.
   */
  async listInventoryStockCounts(requestParameters: ListInventoryStockCountsRequest = {}, initOverrides?: RequestInit): Promise<ListInventoryStockCountsResponse> {
    const response = await this.listInventoryStockCountsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each identifier carries a `strength` describing what it proves: `strong` was recorded before the item sold, `good` at packing, `weak` only after it shipped. The grade is derived from when it was recorded, never from the value itself.
   * List the individually identified units of an inventory item.
   */
  async listInventoryUnitsRaw(requestParameters: ListInventoryUnitsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListInventoryUnitsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listInventoryUnits.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/units`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListInventoryUnitsResponseFromJSON(jsonValue));
  }

  /**
   * Each identifier carries a `strength` describing what it proves: `strong` was recorded before the item sold, `good` at packing, `weak` only after it shipped. The grade is derived from when it was recorded, never from the value itself.
   * List the individually identified units of an inventory item.
   */
  async listInventoryUnits(requestParameters: ListInventoryUnitsRequest, initOverrides?: RequestInit): Promise<ListInventoryUnitsResponse> {
    const response = await this.listInventoryUnitsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open price checks appraisers can answer (Collector level 3+ holding 3+ pieces in the category), newest first, optionally one market category. Each has its bounty; meta.payOn says whether bounties are paid yet.
   */
  async listJobAppraisalsRaw(requestParameters: ListJobAppraisalsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListJobAppraisalsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/jobs/appraisals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListJobAppraisalsResponseFromJSON(jsonValue));
  }

  /**
   * Open price checks appraisers can answer (Collector level 3+ holding 3+ pieces in the category), newest first, optionally one market category. Each has its bounty; meta.payOn says whether bounties are paid yet.
   */
  async listJobAppraisals(requestParameters: ListJobAppraisalsRequest = {}, initOverrides?: RequestInit): Promise<ListJobAppraisalsResponse> {
    const response = await this.listJobAppraisalsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open shifts on the Crossly World Jobs board, soonest first: shop staff shifts in boutiques and grading-desk helper shifts, each with its window, place and pay. meta.payOn says whether Crossly is paying jobs yet.
   */
  async listJobShiftsRaw(requestParameters: ListJobShiftsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListJobShiftsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/jobs/shifts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListJobShiftsResponseFromJSON(jsonValue));
  }

  /**
   * Open shifts on the Crossly World Jobs board, soonest first: shop staff shifts in boutiques and grading-desk helper shifts, each with its window, place and pay. meta.payOn says whether Crossly is paying jobs yet.
   */
  async listJobShifts(requestParameters: ListJobShiftsRequest = {}, initOverrides?: RequestInit): Promise<ListJobShiftsResponse> {
    const response = await this.listJobShiftsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Flat, each with `parentId` (null = a root), `kind` (warehouse, zone, shelf, bin), `code` (what is printed on the shelf), `capacity` (units it holds at most, or null) and what is there now: `itemCount`, `unitCount` (identified units placed there) and `used` (units). Siblings come in pick-path order (`sortOrder`, then code). `archived=true` adds archived locations.
   * List the store\'s inventory locations (warehouses, zones, shelves, bins).
   */
  async listLocationsRaw(requestParameters: ListLocationsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListLocationsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.archived !== undefined) {
      queryParameters['archived'] = requestParameters.archived;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/locations`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListLocationsResponseFromJSON(jsonValue));
  }

  /**
   * Flat, each with `parentId` (null = a root), `kind` (warehouse, zone, shelf, bin), `code` (what is printed on the shelf), `capacity` (units it holds at most, or null) and what is there now: `itemCount`, `unitCount` (identified units placed there) and `used` (units). Siblings come in pick-path order (`sortOrder`, then code). `archived=true` adds archived locations.
   * List the store\'s inventory locations (warehouses, zones, shelves, bins).
   */
  async listLocations(requestParameters: ListLocationsRequest = {}, initOverrides?: RequestInit): Promise<ListLocationsResponse> {
    const response = await this.listLocationsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Live and upcoming Main Stage events, soonest first: brand launches, creator meetups, talks, live sales and festival shows, each with its window and host lineup.
   */
  async listMainStageEventsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListMainStageEventsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/main-stage/events`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListMainStageEventsResponseFromJSON(jsonValue));
  }

  /**
   * Live and upcoming Main Stage events, soonest first: brand launches, creator meetups, talks, live sales and festival shows, each with its window and host lineup.
   */
  async listMainStageEvents(initOverrides?: RequestInit): Promise<ListMainStageEventsResponse> {
    const response = await this.listMainStageEventsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Purchase orders to restock from a supplier, newest first. `status` is `draft`, `ordered`, `received` or `closed`. `totalCents` is the lines plus `shippingCents`; `unitsReceived` of `unitsOrdered` have come in; `fundingDrawId` is set once it was paid with Crossly Funding.
   * List restock purchase orders.
   */
  async listRestockOrdersRaw(requestParameters: ListRestockOrdersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListRestockOrdersResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListRestockOrdersResponseFromJSON(jsonValue));
  }

  /**
   * Purchase orders to restock from a supplier, newest first. `status` is `draft`, `ordered`, `received` or `closed`. `totalCents` is the lines plus `shippingCents`; `unitsReceived` of `unitsOrdered` have come in; `fundingDrawId` is set once it was paid with Crossly Funding.
   * List restock purchase orders.
   */
  async listRestockOrders(requestParameters: ListRestockOrdersRequest = {}, initOverrides?: RequestInit): Promise<ListRestockOrdersResponse> {
    const response = await this.listRestockOrdersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * In lot-number order, which is the order the auctioneer reaches them. Each row carries the same fields as the current lot — `minimumNextBidCents` is the figure the bid transaction evaluates against, and every amount is CENTS. A lot with a `hammerAt` has been sold and one with `skipped: true` failed its reserve; neither takes further bids. The reserve AMOUNT is absent by design and `reserveMet` is the only thing said about it. Which lot is UP is not derivable from this list — the auctioneer is the authority and may skip ahead — so take that from the room state endpoint rather than from the lowest open lot number. A room hosting nothing answers an empty list, not a 404: 404 here means the room does not exist or you may not enter it.
   * The catalogue: every lot in the session this room is hosting.
   */
  async listSpatialAuctionRoomLotsRaw(requestParameters: ListSpatialAuctionRoomLotsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialAuctionRoomLotsResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling listSpatialAuctionRoomLots.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/auction/rooms/{sceneId}/lots`.replace(`{${"sceneId"}}`, encodeURIComponent(String(requestParameters.sceneId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialAuctionRoomLotsResponseFromJSON(jsonValue));
  }

  /**
   * In lot-number order, which is the order the auctioneer reaches them. Each row carries the same fields as the current lot — `minimumNextBidCents` is the figure the bid transaction evaluates against, and every amount is CENTS. A lot with a `hammerAt` has been sold and one with `skipped: true` failed its reserve; neither takes further bids. The reserve AMOUNT is absent by design and `reserveMet` is the only thing said about it. Which lot is UP is not derivable from this list — the auctioneer is the authority and may skip ahead — so take that from the room state endpoint rather than from the lowest open lot number. A room hosting nothing answers an empty list, not a 404: 404 here means the room does not exist or you may not enter it.
   * The catalogue: every lot in the session this room is hosting.
   */
  async listSpatialAuctionRoomLots(requestParameters: ListSpatialAuctionRoomLotsRequest, initOverrides?: RequestInit): Promise<ListSpatialAuctionRoomLotsResponse> {
    const response = await this.listSpatialAuctionRoomLotsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One row per room you OWN that currently has a live-auction session bound into it, with that session\'s title, status and schedule joined in so you do not have to fetch each one to find out whether anything is running. Empty is the ordinary answer: hosting nothing is the normal state of every room on the platform. This is deliberately not \"rooms I could bid in\" — that is the public directory at /api/v1/spatial/public, and enumerating every stranger\'s saleroom here would be a different endpoint wearing this one\'s name. `topics.auction` is the WebSocket topic the price moves on; `topics.room` is null until the room has been shared.
   * Rooms of yours that are hosting an auction.
   */
  async listSpatialAuctionRoomsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialAuctionRoomsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/auction/rooms`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialAuctionRoomsResponseFromJSON(jsonValue));
  }

  /**
   * One row per room you OWN that currently has a live-auction session bound into it, with that session\'s title, status and schedule joined in so you do not have to fetch each one to find out whether anything is running. Empty is the ordinary answer: hosting nothing is the normal state of every room on the platform. This is deliberately not \"rooms I could bid in\" — that is the public directory at /api/v1/spatial/public, and enumerating every stranger\'s saleroom here would be a different endpoint wearing this one\'s name. `topics.auction` is the WebSocket topic the price moves on; `topics.room` is null until the room has been shared.
   * Rooms of yours that are hosting an auction.
   */
  async listSpatialAuctionRooms(initOverrides?: RequestInit): Promise<ListSpatialAuctionRoomsResponse> {
    const response = await this.listSpatialAuctionRoomsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Live resale listings, cheapest first: address, `priceCents` (paid in CBX at spot), Crossly\'s `feeCents` (the 2% CBX skim), weekly maintenance, and the deed\'s `status` and `paidThrough` — a buyer inherits the maintenance clock. `?street=` narrows to one street.
   * Plots for resale.
   */
  async listSpatialDeedListingsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialDeedListingsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/deeds/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialDeedListingsResponseFromJSON(jsonValue));
  }

  /**
   * Live resale listings, cheapest first: address, `priceCents` (paid in CBX at spot), Crossly\'s `feeCents` (the 2% CBX skim), weekly maintenance, and the deed\'s `status` and `paidThrough` — a buyer inherits the maintenance clock. `?street=` narrows to one street.
   * Plots for resale.
   */
  async listSpatialDeedListings(initOverrides?: RequestInit): Promise<ListSpatialDeedListingsResponse> {
    const response = await this.listSpatialDeedListingsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Newest first, filtered by `since`/`until` (ISO 8601, default 30 days, max 366) and optionally by `sceneId`. `unpaidOnly` narrows to the conversations that settled without payment. This is what makes a usage total checkable by hand: each row carries the interval it was priced from. `engagedMs` is SERVER-measured, from two timestamps this server wrote — no client reports its own duration anywhere in this feature — and it is null, not zero, while the conversation is still running. `settledAt` null with an `endedAt` set means billing has not yet run; `unpaidReason` set means it ran and moved nothing. Base units are STRINGS (64-bit integers). THE CUSTOMER IS NOT NAMED. Billing is per customer, but no row here carries a visitor identity — a bill is an account of what was spent, not a list of who walked in, and publishing the user ids of strangers through a seller API key is a different feature with a different consent question.
   * The itemised bill: one row per customer-conversation.
   */
  async listSpatialEmployeeSessionsRaw(requestParameters: ListSpatialEmployeeSessionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialEmployeeSessionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = requestParameters.since;
    }

    if (requestParameters.until !== undefined) {
      queryParameters['until'] = requestParameters.until;
    }

    if (requestParameters.sceneId !== undefined) {
      queryParameters['sceneId'] = requestParameters.sceneId;
    }

    if (requestParameters.unpaidOnly !== undefined) {
      queryParameters['unpaidOnly'] = requestParameters.unpaidOnly;
    }

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/employee/sessions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialEmployeeSessionsResponseFromJSON(jsonValue));
  }

  /**
   * Newest first, filtered by `since`/`until` (ISO 8601, default 30 days, max 366) and optionally by `sceneId`. `unpaidOnly` narrows to the conversations that settled without payment. This is what makes a usage total checkable by hand: each row carries the interval it was priced from. `engagedMs` is SERVER-measured, from two timestamps this server wrote — no client reports its own duration anywhere in this feature — and it is null, not zero, while the conversation is still running. `settledAt` null with an `endedAt` set means billing has not yet run; `unpaidReason` set means it ran and moved nothing. Base units are STRINGS (64-bit integers). THE CUSTOMER IS NOT NAMED. Billing is per customer, but no row here carries a visitor identity — a bill is an account of what was spent, not a list of who walked in, and publishing the user ids of strangers through a seller API key is a different feature with a different consent question.
   * The itemised bill: one row per customer-conversation.
   */
  async listSpatialEmployeeSessions(requestParameters: ListSpatialEmployeeSessionsRequest = {}, initOverrides?: RequestInit): Promise<ListSpatialEmployeeSessionsResponse> {
    const response = await this.listSpatialEmployeeSessionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One row per room that had at least one conversation in the window; rooms with none are ABSENT rather than reported as zero. `since`/`until` are ISO 8601 and default to the last 30 days, and a window may span at most 366 days — longer is a 400, not a silently shortened period. Money: `billedCents` is COSM cents that were actually charged, and it is the figure to report. `burnBaseUnits` and `poolBaseUnits` are COSM base units as STRINGS because they are 64-bit integers — half the fee is destroyed and half moves to the employee-tax pool. `openConversations` are running right now: measured, not yet billed, and contributing 0 to every money field until they settle, so a total read mid-conversation is a floor rather than a final figure. `unpaidConversations` were settled WITHOUT payment — the seller was short of COSM or COSM is not live on this deployment — and each of those also suspended the employee in that room; they are not a debt and will never be retried. `meta.totals` is the same window summed in the database, not the sum of the rows. `meta.rate` restates the price so a figure can be checked by hand: billing is per STARTED minute, per CUSTOMER, only while somebody is engaged. An employee standing in an empty shop costs nothing.
   * What your shop employees cost over a period, per room.
   */
  async listSpatialEmployeeUsageRaw(requestParameters: ListSpatialEmployeeUsageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialEmployeeUsageResponse>> {
    const queryParameters: any = {};

    if (requestParameters.since !== undefined) {
      queryParameters['since'] = requestParameters.since;
    }

    if (requestParameters.until !== undefined) {
      queryParameters['until'] = requestParameters.until;
    }

    if (requestParameters.sceneId !== undefined) {
      queryParameters['sceneId'] = requestParameters.sceneId;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/employee/usage`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialEmployeeUsageResponseFromJSON(jsonValue));
  }

  /**
   * One row per room that had at least one conversation in the window; rooms with none are ABSENT rather than reported as zero. `since`/`until` are ISO 8601 and default to the last 30 days, and a window may span at most 366 days — longer is a 400, not a silently shortened period. Money: `billedCents` is COSM cents that were actually charged, and it is the figure to report. `burnBaseUnits` and `poolBaseUnits` are COSM base units as STRINGS because they are 64-bit integers — half the fee is destroyed and half moves to the employee-tax pool. `openConversations` are running right now: measured, not yet billed, and contributing 0 to every money field until they settle, so a total read mid-conversation is a floor rather than a final figure. `unpaidConversations` were settled WITHOUT payment — the seller was short of COSM or COSM is not live on this deployment — and each of those also suspended the employee in that room; they are not a debt and will never be retried. `meta.totals` is the same window summed in the database, not the sum of the rows. `meta.rate` restates the price so a figure can be checked by hand: billing is per STARTED minute, per CUSTOMER, only while somebody is engaged. An employee standing in an empty shop costs nothing.
   * What your shop employees cost over a period, per room.
   */
  async listSpatialEmployeeUsage(requestParameters: ListSpatialEmployeeUsageRequest = {}, initOverrides?: RequestInit): Promise<ListSpatialEmployeeUsageResponse> {
    const response = await this.listSpatialEmployeeUsageRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your moment emotes, newest first: unbox (a Crossly purchase delivered), slab_flip (a card graded through Crossly Grading), handshake (a trade-table shake settled). Each plays once in a room; playedAt is null until then. ready=true lists only the unplayed ones.
   */
  async listSpatialMomentsRaw(requestParameters: ListSpatialMomentsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialMomentsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.ready !== undefined) {
      queryParameters['ready'] = requestParameters.ready;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/moments`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialMomentsResponseFromJSON(jsonValue));
  }

  /**
   * Your moment emotes, newest first: unbox (a Crossly purchase delivered), slab_flip (a card graded through Crossly Grading), handshake (a trade-table shake settled). Each plays once in a room; playedAt is null until then. ready=true lists only the unplayed ones.
   */
  async listSpatialMoments(requestParameters: ListSpatialMomentsRequest = {}, initOverrides?: RequestInit): Promise<ListSpatialMomentsResponse> {
    const response = await this.listSpatialMomentsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your party\'s shared wishlist, newest first: each listing (title, price in cents, image, shop slug while it is live), who added it, and every member\'s thumb up or down with the totals. Empty when you are in no party.
   */
  async listSpatialPartyWishlistRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWorldPartyWishlistResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/party/wishlist`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWorldPartyWishlistResponseFromJSON(jsonValue));
  }

  /**
   * Your party\'s shared wishlist, newest first: each listing (title, price in cents, image, shop slug while it is live), who added it, and every member\'s thumb up or down with the totals. Empty when you are in no party.
   */
  async listSpatialPartyWishlist(initOverrides?: RequestInit): Promise<CreateWorldPartyWishlistResponse> {
    const response = await this.listSpatialPartyWishlistRaw(initOverrides);
    return await response.value();
  }

  /**
   * The directory behind world-hopping. A room becomes public when its owner shares it; this lists those, newest first, with enough to draw a doorway AND enough to choose one — name, slug, category, itemCount, up to four previewImages, forSaleCount, a priceFromCents/priceToCents band and updatedAt. The band is the cheapest and dearest thing for sale in the room, never a quote for one object: /api/public/spatial/{slug}/offers is the authority on that. Fetch the room itself from /api/public/spatial/{slug}. Rooms with no items are omitted: an empty room is not a destination.
   * Public rooms anyone can walk into.
   */
  async listSpatialPublicRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialPublicResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/public`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialPublicResponseFromJSON(jsonValue));
  }

  /**
   * The directory behind world-hopping. A room becomes public when its owner shares it; this lists those, newest first, with enough to draw a doorway AND enough to choose one — name, slug, category, itemCount, up to four previewImages, forSaleCount, a priceFromCents/priceToCents band and updatedAt. The band is the cheapest and dearest thing for sale in the room, never a quote for one object: /api/public/spatial/{slug}/offers is the authority on that. Fetch the room itself from /api/public/spatial/{slug}. Rooms with no items are omitted: an empty room is not a destination.
   * Public rooms anyone can walk into.
   */
  async listSpatialPublic(initOverrides?: RequestInit): Promise<ListSpatialPublicResponse> {
    const response = await this.listSpatialPublicRaw(initOverrides);
    return await response.value();
  }

  /**
   * Price, stock, condition and grade for everything in the room its owner is actually selling. Correlate to the room by `itemId`, which is the SAME id the scene payload publishes per item — never by title. An item in the room with no row here is not for sale; an empty array means the owner is showing the collection rather than selling it, which is a different answer from a 404 (no such shared room). SEPARATE CALL ON PURPOSE: the room\'s geometry is stable for minutes, a price is not — it changes whenever the seller edits a listing. Re-read this before quoting, and do not cache a price alongside a cached room. `priceCents` is CENTS. `available` is remaining stock, or null when the listing declares none; null is unknown, not zero. Where an item sits inside more than one active listing, the offer quoted is the one for that item alone rather than a bundle it belongs to.
   * What is for sale in a shared room.
   */
  async listSpatialPublicOffersRaw(requestParameters: ListSpatialPublicOffersRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialPublicOffersResponse>> {
    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling listSpatialPublicOffers.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/public/{slug}/offers`.replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialPublicOffersResponseFromJSON(jsonValue));
  }

  /**
   * Price, stock, condition and grade for everything in the room its owner is actually selling. Correlate to the room by `itemId`, which is the SAME id the scene payload publishes per item — never by title. An item in the room with no row here is not for sale; an empty array means the owner is showing the collection rather than selling it, which is a different answer from a 404 (no such shared room). SEPARATE CALL ON PURPOSE: the room\'s geometry is stable for minutes, a price is not — it changes whenever the seller edits a listing. Re-read this before quoting, and do not cache a price alongside a cached room. `priceCents` is CENTS. `available` is remaining stock, or null when the listing declares none; null is unknown, not zero. Where an item sits inside more than one active listing, the offer quoted is the one for that item alone rather than a bundle it belongs to.
   * What is for sale in a shared room.
   */
  async listSpatialPublicOffers(requestParameters: ListSpatialPublicOffersRequest, initOverrides?: RequestInit): Promise<ListSpatialPublicOffersResponse> {
    const response = await this.listSpatialPublicOffersRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * One row per physical transition: which item, from which node, to which node, when, and of what kind (placed/moved/picked/shipped/received/removed). Nodes are referenced by id; the `fromCode`/`toCode` strings are display snapshots of the location code AT THE TIME and are not stable identifiers — correlate on the node ids. `since`/`until` are ISO timestamps, defaulting to the last seven days and clamped to 90. Movements are NOT attributed to individual team members on this surface: a token has no team role, so there is no honest way to decide whether its holder may see who did the work.
   * Stock movements in a room over a time window.
   */
  async listSpatialSceneMovementsRaw(requestParameters: ListSpatialSceneMovementsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialSceneMovementsResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listSpatialSceneMovements.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/scenes/{id}/movements`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialSceneMovementsResponseFromJSON(jsonValue));
  }

  /**
   * One row per physical transition: which item, from which node, to which node, when, and of what kind (placed/moved/picked/shipped/received/removed). Nodes are referenced by id; the `fromCode`/`toCode` strings are display snapshots of the location code AT THE TIME and are not stable identifiers — correlate on the node ids. `since`/`until` are ISO timestamps, defaulting to the last seven days and clamped to 90. Movements are NOT attributed to individual team members on this surface: a token has no team role, so there is no honest way to decide whether its holder may see who did the work.
   * Stock movements in a room over a time window.
   */
  async listSpatialSceneMovements(requestParameters: ListSpatialSceneMovementsRequest, initOverrides?: RequestInit): Promise<ListSpatialSceneMovementsResponse> {
    const response = await this.listSpatialSceneMovementsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The seller\'s ONE shop (kind `shop`, every display in one boutique) and their warehouse. Both are created on first read rather than requiring setup, so this call is safe to treat as the entry point. Older per-category rooms may also be listed as kind `collection`; they are no longer created or shown to visitors.
   * The rooms this account has.
   */
  async listSpatialScenesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialScenesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/scenes`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialScenesResponseFromJSON(jsonValue));
  }

  /**
   * The seller\'s ONE shop (kind `shop`, every display in one boutique) and their warehouse. Both are created on first read rather than requiring setup, so this call is safe to treat as the entry point. Older per-category rooms may also be listed as kind `collection`; they are no longer created or shown to visitors.
   * The rooms this account has.
   */
  async listSpatialScenes(initOverrides?: RequestInit): Promise<ListSpatialScenesResponse> {
    const response = await this.listSpatialScenesRaw(initOverrides);
    return await response.value();
  }

  /**
   * One per street your shop stands on, Main Street first.
   * Your shop\'s addresses.
   */
  async listSpatialShopAddressesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialShopAddressesResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/shop/addresses`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialShopAddressesResponseFromJSON(jsonValue));
  }

  /**
   * One per street your shop stands on, Main Street first.
   * Your shop\'s addresses.
   */
  async listSpatialShopAddresses(initOverrides?: RequestInit): Promise<ListSpatialShopAddressesResponse> {
    const response = await this.listSpatialShopAddressesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each shop you hold a live staff grant on, with your wage.
   * Shops you work in.
   */
  async listSpatialStaffingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialStaffingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/staffing`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialStaffingResponseFromJSON(jsonValue));
  }

  /**
   * Each shop you hold a live staff grant on, with your wage.
   * Shops you work in.
   */
  async listSpatialStaffing(initOverrides?: RequestInit): Promise<ListSpatialStaffingResponse> {
    const response = await this.listSpatialStaffingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Streets the store (`X-Storefront-Id`, else your default store) holds or asked to found, newest first: `status` (pending review, approved, founding, active, dormant, rejected, released), `upkeep` (active, grace, delinquent -- a delinquent owner collects no stall rent; three weeks late the street is foreclosed and closed), `paidThrough`, `admission`, `occupied` of `plotCount`, `pendingApplications`, and Crossly\'s `reviewNote`.
   * Streets your store holds.
   */
  async listSpatialStreetMineRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialStreetMineResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets/mine`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialStreetMineResponseFromJSON(jsonValue));
  }

  /**
   * Streets the store (`X-Storefront-Id`, else your default store) holds or asked to found, newest first: `status` (pending review, approved, founding, active, dormant, rejected, released), `upkeep` (active, grace, delinquent -- a delinquent owner collects no stall rent; three weeks late the street is foreclosed and closed), `paidThrough`, `admission`, `occupied` of `plotCount`, `pendingApplications`, and Crossly\'s `reviewNote`.
   * Streets your store holds.
   */
  async listSpatialStreetMine(initOverrides?: RequestInit): Promise<ListSpatialStreetMineResponse> {
    const response = await this.listSpatialStreetMineRaw(initOverrides);
    return await response.value();
  }

  /**
   * Active streets with `plotCount` and how many plots are `occupied`. `platform: true` is Crossly\'s own street (Main Street), where every public shop has a plot.
   * Every street in the world.
   */
  async listSpatialStreetsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListSpatialStreetsResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/streets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListSpatialStreetsResponseFromJSON(jsonValue));
  }

  /**
   * Active streets with `plotCount` and how many plots are `occupied`. `platform: true` is Crossly\'s own street (Main Street), where every public shop has a plot.
   * Every street in the world.
   */
  async listSpatialStreets(initOverrides?: RequestInit): Promise<ListSpatialStreetsResponse> {
    const response = await this.listSpatialStreetsRaw(initOverrides);
    return await response.value();
  }

  /**
   * The people you blocked in Crossly World, as you saw them (label, never the account behind a pseudonym), oldest first. Blocks are made in a room, on the person.
   */
  async listWorldBlocksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldBlocksResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/blocks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldBlocksResponseFromJSON(jsonValue));
  }

  /**
   * The people you blocked in Crossly World, as you saw them (label, never the account behind a pseudonym), oldest first. Blocks are made in a room, on the person.
   */
  async listWorldBlocks(initOverrides?: RequestInit): Promise<ListWorldBlocksResponse> {
    const response = await this.listWorldBlocksRaw(initOverrides);
    return await response.value();
  }

  /**
   * Find an item on a shelf anywhere in Crossly World: what public rooms have for sale now, by title or catalogue name (q, 2+ characters). Each hit names the room (roomSlug) and the item (itemId); /c/<roomSlug>?item=<itemId> opens it there.
   */
  async listWorldItemSearchRaw(requestParameters: ListWorldItemSearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldItemSearchResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/items/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldItemSearchResponseFromJSON(jsonValue));
  }

  /**
   * Find an item on a shelf anywhere in Crossly World: what public rooms have for sale now, by title or catalogue name (q, 2+ characters). Each hit names the room (roomSlug) and the item (itemId); /c/<roomSlug>?item=<itemId> opens it there.
   */
  async listWorldItemSearch(requestParameters: ListWorldItemSearchRequest = {}, initOverrides?: RequestInit): Promise<ListWorldItemSearchResponse> {
    const response = await this.listWorldItemSearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Items your room shows but does not sell that visitors said they would buy (\"I\'d buy this\"), most wanted first: itemId and how many people.
   */
  async listWorldRoomWantsRaw(requestParameters: ListWorldRoomWantsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWorldRoomWantsResponse>> {
    if (requestParameters.sceneId === null || requestParameters.sceneId === undefined) {
      throw new runtime.RequiredError('sceneId','Required parameter requestParameters.sceneId was null or undefined when calling listWorldRoomWants.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/world/rooms/{sceneId}/wants`.replace(`{${"sceneId"}}`, encodeURIComponent(String(requestParameters.sceneId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWorldRoomWantsResponseFromJSON(jsonValue));
  }

  /**
   * Items your room shows but does not sell that visitors said they would buy (\"I\'d buy this\"), most wanted first: itemId and how many people.
   */
  async listWorldRoomWants(requestParameters: ListWorldRoomWantsRequest, initOverrides?: RequestInit): Promise<ListWorldRoomWantsResponse> {
    const response = await this.listWorldRoomWantsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `q` matches a serial / IMEI anywhere in an identifier after normalisation (uppercase, spaces and dashes ignored), or the item title / SKU. Filter with `status` (available, reserved, sold, returned, written_off), `locationId` (units placed there) and `itemId`. Newest change first; `limit` 1-100 (default 50) and `offset`. `meta.total` is the match count, `meta.nextOffset` the next page (absent on the last). Each identifier carries its `strength` (strong / good / weak), graded from when it was recorded relative to the sale. The store is the one the `X-Storefront-Id` header names (the default store without one).
   * Search the identified units of your store (serials, IMEIs) across every item.
   */
  async searchInventoryUnitsRaw(requestParameters: SearchInventoryUnitsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<SearchInventoryUnitsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.locationId !== undefined) {
      queryParameters['locationId'] = requestParameters.locationId;
    }

    if (requestParameters.itemId !== undefined) {
      queryParameters['itemId'] = requestParameters.itemId;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/units`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => SearchInventoryUnitsResponseFromJSON(jsonValue));
  }

  /**
   * `q` matches a serial / IMEI anywhere in an identifier after normalisation (uppercase, spaces and dashes ignored), or the item title / SKU. Filter with `status` (available, reserved, sold, returned, written_off), `locationId` (units placed there) and `itemId`. Newest change first; `limit` 1-100 (default 50) and `offset`. `meta.total` is the match count, `meta.nextOffset` the next page (absent on the last). Each identifier carries its `strength` (strong / good / weak), graded from when it was recorded relative to the sale. The store is the one the `X-Storefront-Id` header names (the default store without one).
   * Search the identified units of your store (serials, IMEIs) across every item.
   */
  async searchInventoryUnits(requestParameters: SearchInventoryUnitsRequest = {}, initOverrides?: RequestInit): Promise<SearchInventoryUnitsResponse> {
    const response = await this.searchInventoryUnitsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Update an inventory item (partial).
   */
  async updateInventoryRaw(requestParameters: UpdateInventoryOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateInventoryResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateInventory.');
    }

    if (requestParameters.updateInventoryRequest === null || requestParameters.updateInventoryRequest === undefined) {
      throw new runtime.RequiredError('updateInventoryRequest','Required parameter requestParameters.updateInventoryRequest was null or undefined when calling updateInventory.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInventoryRequestToJSON(requestParameters.updateInventoryRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateInventoryResponseFromJSON(jsonValue));
  }

  /**
   * Update an inventory item (partial).
   */
  async updateInventory(requestParameters: UpdateInventoryOperationRequest, initOverrides?: RequestInit): Promise<CreateInventoryResponse> {
    const response = await this.updateInventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Assign many inventory items to a teammate, round robin across several, or unassign them (null).
   */
  async updateInventoryAssigneeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/assignee`,
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeResponseFromJSON(jsonValue));
  }

  /**
   * Assign many inventory items to a teammate, round robin across several, or unassign them (null).
   */
  async updateInventoryAssignee(initOverrides?: RequestInit): Promise<UpdateOrderAssigneeResponse> {
    const response = await this.updateInventoryAssigneeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Assign one inventory item to a teammate, or unassign it (null).
   */
  async updateInventoryAssigneeByIdRaw(requestParameters: UpdateInventoryAssigneeByIdRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateOrderAssigneeByIdResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateInventoryAssigneeById.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/assignee`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateOrderAssigneeByIdResponseFromJSON(jsonValue));
  }

  /**
   * Assign one inventory item to a teammate, or unassign it (null).
   */
  async updateInventoryAssigneeById(requestParameters: UpdateInventoryAssigneeByIdRequest, initOverrides?: RequestInit): Promise<UpdateOrderAssigneeByIdResponse> {
    const response = await this.updateInventoryAssigneeByIdRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send `components`: `[{ componentItemId, qty }]`, the full contents (qty = units of that item one kit uses). The item becomes a kit; an empty list makes it a plain item again. Returns the kit (`kit`, as GET /v1/inventory/:id/kit) and, when its count changed and was pushed to its marketplaces, `cascade`. 400 `inventory_kit_self` (a kit cannot contain itself), `inventory_kit_duplicate`, `inventory_kit_qty`, `inventory_kit_too_many`, `inventory_kit_nested` (a kit inside a kit, or this item is already in a kit), `inventory_kit_component_not_found`. A kit\'s stock cannot be adjusted directly: `inventory_kit_stock_derived`.
   * Set an inventory kit\'s contents.
   */
  async updateInventoryKitRaw(requestParameters: UpdateInventoryKitOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateInventoryKitResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateInventoryKit.');
    }

    if (requestParameters.updateInventoryKitRequest === null || requestParameters.updateInventoryKitRequest === undefined) {
      throw new runtime.RequiredError('updateInventoryKitRequest','Required parameter requestParameters.updateInventoryKitRequest was null or undefined when calling updateInventoryKit.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/{id}/kit`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateInventoryKitRequestToJSON(requestParameters.updateInventoryKitRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateInventoryKitResponseFromJSON(jsonValue));
  }

  /**
   * Send `components`: `[{ componentItemId, qty }]`, the full contents (qty = units of that item one kit uses). The item becomes a kit; an empty list makes it a plain item again. Returns the kit (`kit`, as GET /v1/inventory/:id/kit) and, when its count changed and was pushed to its marketplaces, `cascade`. 400 `inventory_kit_self` (a kit cannot contain itself), `inventory_kit_duplicate`, `inventory_kit_qty`, `inventory_kit_too_many`, `inventory_kit_nested` (a kit inside a kit, or this item is already in a kit), `inventory_kit_component_not_found`. A kit\'s stock cannot be adjusted directly: `inventory_kit_stock_derived`.
   * Set an inventory kit\'s contents.
   */
  async updateInventoryKit(requestParameters: UpdateInventoryKitOperationRequest, initOverrides?: RequestInit): Promise<UpdateInventoryKitResponse> {
    const response = await this.updateInventoryKitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Send `template` and/or `fields` (the full list); unknown keys are a 400. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`.
   * Set the store\'s default label template and fields.
   */
  async updateInventoryLabelPrintSettingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetInventoryLabelPrintSettingResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/inventory/labels/print-settings`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetInventoryLabelPrintSettingResponseFromJSON(jsonValue));
  }

  /**
   * Send `template` and/or `fields` (the full list); unknown keys are a 400. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`.
   * Set the store\'s default label template and fields.
   */
  async updateInventoryLabelPrintSetting(initOverrides?: RequestInit): Promise<GetInventoryLabelPrintSettingResponse> {
    const response = await this.updateInventoryLabelPrintSettingRaw(initOverrides);
    return await response.value();
  }

  /**
   * Any of `code`, `name`, `kind`, `capacity` (null = no limit), `parentId` (null = top level; never inside itself or another store) and `sortOrder`. A new code is written onto every item there (their storage bin) at once.
   * Change an inventory location.
   */
  async updateLocationRaw(requestParameters: UpdateLocationOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<LocationResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateLocation.');
    }

    if (requestParameters.updateLocationRequest === null || requestParameters.updateLocationRequest === undefined) {
      throw new runtime.RequiredError('updateLocationRequest','Required parameter requestParameters.updateLocationRequest was null or undefined when calling updateLocation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/locations/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateLocationRequestToJSON(requestParameters.updateLocationRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => LocationResponseFromJSON(jsonValue));
  }

  /**
   * Any of `code`, `name`, `kind`, `capacity` (null = no limit), `parentId` (null = top level; never inside itself or another store) and `sortOrder`. A new code is written onto every item there (their storage bin) at once.
   * Change an inventory location.
   */
  async updateLocation(requestParameters: UpdateLocationOperationRequest, initOverrides?: RequestInit): Promise<LocationResponse> {
    const response = await this.updateLocationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Lines and the supplier change only on a `draft` (409 `restock_order_locked` after); shipping until the first receipt. `status: ordered` sends a draft; `status: closed` finishes any open order, received in part or not at all. 409 `restock_order_closed` once closed.
   * Update a restock purchase order, send it or close it.
   */
  async updateRestockOrderRaw(requestParameters: UpdateRestockOrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateRestockOrderResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateRestockOrder.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/restock-orders/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateRestockOrderRequestToJSON(requestParameters.updateRestockOrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateRestockOrderResponseFromJSON(jsonValue));
  }

  /**
   * Lines and the supplier change only on a `draft` (409 `restock_order_locked` after); shipping until the first receipt. `status: ordered` sends a draft; `status: closed` finishes any open order, received in part or not at all. 409 `restock_order_closed` once closed.
   * Update a restock purchase order, send it or close it.
   */
  async updateRestockOrder(requestParameters: UpdateRestockOrderOperationRequest, initOverrides?: RequestInit): Promise<CreateRestockOrderResponse> {
    const response = await this.updateRestockOrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A full replace, not a patch: every field is written from this body, so read GET /api/v1/spatial/employee/config first and send it back changed. Owner-only — a room this account does not own answers 404, the same as one that does not exist. `brainKind` is idle (stands there), rules (`rules` evaluated in order, first match wins, max 12) or agent (your endpoint decides, and an endpoint URL is then required). A rule is `{ when, afterSeconds?, do: { act, line?, offerId?, itemId? } }`; `when` and `do.act` must come from the published vocabularies and anything else is a 400. NOTHING IN A RULE CARRIES A PRICE — `do.offerId` is a key into your own offers and the server prices it, so an employee can propose a discount it cannot grant. `displayName` and `do.line` must be printable ASCII: they are drawn in the room from a fixed glyph atlas and anything else renders as a floating box, so they are refused rather than silently rewritten. `agentEndpointUrl` is resolved and validated before it is stored — a public-looking hostname that answers with a private address is refused here rather than accepted and then never called. THE SIGNING SECRET IS RETURNED AT MOST ONCE, in the response that MINTS it: when you pass `rotateSecret: true`, or when you set an agent endpoint on a room that had no secret. Store it then — there is no read path that will ever return it again, and `hasAgentSecret` is all any GET will say. Send an Idempotency-Key if you might retry a rotation: without one, a retried rotate mints a SECOND secret and invalidates the one you just received. Saving anything also CLEARS a suspension — if the employee was paused for want of COSM it is back on the floor, and will be paused again by the next refused charge. Note what this endpoint cannot do: it cannot start a conversation. Engagements are emitted by the room as it is drawn, and they are what costs money.
   * Create or replace the shop employee in one of your rooms.
   */
  async updateSpatialEmployeeConfigRaw(requestParameters: UpdateSpatialEmployeeConfigOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialEmployeeConfigResponse>> {
    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/employee/config`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateSpatialEmployeeConfigRequestToJSON(requestParameters.updateSpatialEmployeeConfigRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialEmployeeConfigResponseFromJSON(jsonValue));
  }

  /**
   * A full replace, not a patch: every field is written from this body, so read GET /api/v1/spatial/employee/config first and send it back changed. Owner-only — a room this account does not own answers 404, the same as one that does not exist. `brainKind` is idle (stands there), rules (`rules` evaluated in order, first match wins, max 12) or agent (your endpoint decides, and an endpoint URL is then required). A rule is `{ when, afterSeconds?, do: { act, line?, offerId?, itemId? } }`; `when` and `do.act` must come from the published vocabularies and anything else is a 400. NOTHING IN A RULE CARRIES A PRICE — `do.offerId` is a key into your own offers and the server prices it, so an employee can propose a discount it cannot grant. `displayName` and `do.line` must be printable ASCII: they are drawn in the room from a fixed glyph atlas and anything else renders as a floating box, so they are refused rather than silently rewritten. `agentEndpointUrl` is resolved and validated before it is stored — a public-looking hostname that answers with a private address is refused here rather than accepted and then never called. THE SIGNING SECRET IS RETURNED AT MOST ONCE, in the response that MINTS it: when you pass `rotateSecret: true`, or when you set an agent endpoint on a room that had no secret. Store it then — there is no read path that will ever return it again, and `hasAgentSecret` is all any GET will say. Send an Idempotency-Key if you might retry a rotation: without one, a retried rotate mints a SECOND secret and invalidates the one you just received. Saving anything also CLEARS a suspension — if the employee was paused for want of COSM it is back on the floor, and will be paused again by the next refused charge. Note what this endpoint cannot do: it cannot start a conversation. Engagements are emitted by the room as it is drawn, and they are what costs money.
   * Create or replace the shop employee in one of your rooms.
   */
  async updateSpatialEmployeeConfig(requestParameters: UpdateSpatialEmployeeConfigOperationRequest = {}, initOverrides?: RequestInit): Promise<UpdateSpatialEmployeeConfigResponse> {
    const response = await this.updateSpatialEmployeeConfigRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Body `{ wageWeeklyCents }` ($1-$2,000), or null to clear it.
   * Set a staff member\'s weekly wage.
   */
  async updateSpatialShopStaffWageRaw(requestParameters: UpdateSpatialShopStaffWageRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateSpatialShopStaffWageResponse>> {
    if (requestParameters.grantId === null || requestParameters.grantId === undefined) {
      throw new runtime.RequiredError('grantId','Required parameter requestParameters.grantId was null or undefined when calling updateSpatialShopStaffWage.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/spatial/shop/staff/{grantId}/wage`.replace(`{${"grantId"}}`, encodeURIComponent(String(requestParameters.grantId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateSpatialShopStaffWageResponseFromJSON(jsonValue));
  }

  /**
   * Body `{ wageWeeklyCents }` ($1-$2,000), or null to clear it.
   * Set a staff member\'s weekly wage.
   */
  async updateSpatialShopStaffWage(requestParameters: UpdateSpatialShopStaffWageRequest, initOverrides?: RequestInit): Promise<UpdateSpatialShopStaffWageResponse> {
    const response = await this.updateSpatialShopStaffWageRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListInventoryKindEnum {
  Physical = 'physical',
  Web3 = 'web3'
}
export enum ListInventoryPlatformModeEnum {
  Listed = 'listed',
  NotListed = 'not_listed'
}
export enum ListInventoryKitsEnum {
  True = 'true',
  False = 'false'
}
export enum ListInventoryAdjustmentsReasonEnum {
  Sold = 'sold',
  Lost = 'lost',
  Received = 'received',
  Released = 'released',
  Found = 'found',
  Reserved = 'reserved',
  Returned = 'returned',
  Recount = 'recount',
  Damaged = 'damaged',
  WrittenOff = 'written_off',
  Transfer = 'transfer',
  Correction = 'correction'
}
export enum ListInventoryStockCountsStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Applied = 'applied',
  Reviewing = 'reviewing'
}
export enum ListRestockOrdersStatusEnum {
  Draft = 'draft',
  Closed = 'closed',
  Received = 'received',
  Ordered = 'ordered'
}
export enum ListSpatialMomentsReadyEnum {
  True = 'true',
  False = 'false'
}
export enum SearchInventoryUnitsStatusEnum {
  Available = 'available',
  Sold = 'sold',
  Reserved = 'reserved',
  Returned = 'returned',
  WrittenOff = 'written_off'
}
