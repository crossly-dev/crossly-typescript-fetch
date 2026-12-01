import * as runtime from '../runtime.ts';
import {
  CreateWeb3AlertRequest,
  CreateWeb3AlertRequestFromJSON,
  CreateWeb3AlertRequestToJSON,
  CreateWeb3AuctionRequest,
  CreateWeb3AuctionRequestFromJSON,
  CreateWeb3AuctionRequestToJSON,
  CreateWeb3AuctionResponse,
  CreateWeb3AuctionResponseFromJSON,
  CreateWeb3AuctionResponseToJSON,
  CreateWeb3CreatorClaimRequest,
  CreateWeb3CreatorClaimRequestFromJSON,
  CreateWeb3CreatorClaimRequestToJSON,
  CreateWeb3CreatorClaimResponse,
  CreateWeb3CreatorClaimResponseFromJSON,
  CreateWeb3CreatorClaimResponseToJSON,
  CreateWeb3CrosslistRequest,
  CreateWeb3CrosslistRequestFromJSON,
  CreateWeb3CrosslistRequestToJSON,
  CreateWeb3CrosslistResponse,
  CreateWeb3CrosslistResponseFromJSON,
  CreateWeb3CrosslistResponseToJSON,
  CreateWeb3DropRemindResponse,
  CreateWeb3DropRemindResponseFromJSON,
  CreateWeb3DropRemindResponseToJSON,
  CreateWeb3FavoriteRequest,
  CreateWeb3FavoriteRequestFromJSON,
  CreateWeb3FavoriteRequestToJSON,
  CreateWeb3FavoriteResponse,
  CreateWeb3FavoriteResponseFromJSON,
  CreateWeb3FavoriteResponseToJSON,
  CreateWeb3LaunchAirdropResponse,
  CreateWeb3LaunchAirdropResponseFromJSON,
  CreateWeb3LaunchAirdropResponseToJSON,
  CreateWeb3LaunchArtResponse,
  CreateWeb3LaunchArtResponseFromJSON,
  CreateWeb3LaunchArtResponseToJSON,
  CreateWeb3LaunchFollowCreatorResponse,
  CreateWeb3LaunchFollowCreatorResponseFromJSON,
  CreateWeb3LaunchFollowCreatorResponseToJSON,
  CreateWeb3LaunchRequest,
  CreateWeb3LaunchRequestFromJSON,
  CreateWeb3LaunchRequestToJSON,
  CreateWeb3LaunchRevealResponse,
  CreateWeb3LaunchRevealResponseFromJSON,
  CreateWeb3LaunchRevealResponseToJSON,
  CreateWeb3OrderFulfillmentBatchRequest,
  CreateWeb3OrderFulfillmentBatchRequestFromJSON,
  CreateWeb3OrderFulfillmentBatchRequestToJSON,
  CreateWeb3OrderFulfillmentBatchResponse,
  CreateWeb3OrderFulfillmentBatchResponseFromJSON,
  CreateWeb3OrderFulfillmentBatchResponseToJSON,
  CreateWeb3OrderRequest,
  CreateWeb3OrderRequestFromJSON,
  CreateWeb3OrderRequestToJSON,
  CreateWeb3OrderResponse,
  CreateWeb3OrderResponseFromJSON,
  CreateWeb3OrderResponseToJSON,
  CreateWeb3PhygitalRedeemRequest,
  CreateWeb3PhygitalRedeemRequestFromJSON,
  CreateWeb3PhygitalRedeemRequestToJSON,
  CreateWeb3PhygitalRedeemResponse,
  CreateWeb3PhygitalRedeemResponseFromJSON,
  CreateWeb3PhygitalRedeemResponseToJSON,
  CreateWeb3PhygitalRedemptionShipRequest,
  CreateWeb3PhygitalRedemptionShipRequestFromJSON,
  CreateWeb3PhygitalRedemptionShipRequestToJSON,
  CreateWeb3PhygitalRequest,
  CreateWeb3PhygitalRequestFromJSON,
  CreateWeb3PhygitalRequestToJSON,
  CreateWeb3PhygitalResponse,
  CreateWeb3PhygitalResponseFromJSON,
  CreateWeb3PhygitalResponseToJSON,
  CreateWeb3RaribleDraftRequest,
  CreateWeb3RaribleDraftRequestFromJSON,
  CreateWeb3RaribleDraftRequestToJSON,
  CreateWeb3RaribleDraftResponse,
  CreateWeb3RaribleDraftResponseFromJSON,
  CreateWeb3RaribleDraftResponseToJSON,
  CreateWeb3RaribleListingRequest,
  CreateWeb3RaribleListingRequestFromJSON,
  CreateWeb3RaribleListingRequestToJSON,
  CreateWeb3SolanaListTxRequest,
  CreateWeb3SolanaListTxRequestFromJSON,
  CreateWeb3SolanaListTxRequestToJSON,
  CreateWeb3SolanaListTxResponse,
  CreateWeb3SolanaListTxResponseFromJSON,
  CreateWeb3SolanaListTxResponseToJSON,
  CreateWeb3SolanaListingRequest,
  CreateWeb3SolanaListingRequestFromJSON,
  CreateWeb3SolanaListingRequestToJSON,
  CreateWeb3SolanaOfferAcceptTxRequest,
  CreateWeb3SolanaOfferAcceptTxRequestFromJSON,
  CreateWeb3SolanaOfferAcceptTxRequestToJSON,
  CreateWeb3SolanaOfferCancelTxRequest,
  CreateWeb3SolanaOfferCancelTxRequestFromJSON,
  CreateWeb3SolanaOfferCancelTxRequestToJSON,
  CreateWeb3SolanaOfferConfirmRequest,
  CreateWeb3SolanaOfferConfirmRequestFromJSON,
  CreateWeb3SolanaOfferConfirmRequestToJSON,
  CreateWeb3SolanaOfferConfirmResponse,
  CreateWeb3SolanaOfferConfirmResponseFromJSON,
  CreateWeb3SolanaOfferConfirmResponseToJSON,
  CreateWeb3SolanaOfferRequest,
  CreateWeb3SolanaOfferRequestFromJSON,
  CreateWeb3SolanaOfferRequestToJSON,
  CreateWeb3SolanaOfferTxRequest,
  CreateWeb3SolanaOfferTxRequestFromJSON,
  CreateWeb3SolanaOfferTxRequestToJSON,
  CreateWeb3SolanaOfferTxResponse,
  CreateWeb3SolanaOfferTxResponseFromJSON,
  CreateWeb3SolanaOfferTxResponseToJSON,
  CreateWeb3SolanaOrderBuyTxRequest,
  CreateWeb3SolanaOrderBuyTxRequestFromJSON,
  CreateWeb3SolanaOrderBuyTxRequestToJSON,
  CreateWeb3SolanaOrderBuyTxResponse,
  CreateWeb3SolanaOrderBuyTxResponseFromJSON,
  CreateWeb3SolanaOrderBuyTxResponseToJSON,
  CreateWeb3SolanaOrderConfirmRequest,
  CreateWeb3SolanaOrderConfirmRequestFromJSON,
  CreateWeb3SolanaOrderConfirmRequestToJSON,
  CreateWeb3SolanaTensorBidConfirmResponse,
  CreateWeb3SolanaTensorBidConfirmResponseFromJSON,
  CreateWeb3SolanaTensorBidConfirmResponseToJSON,
  CreateWeb3SolanaTensorBidPlaceTxResponse,
  CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON,
  CreateWeb3SolanaTensorBidPlaceTxResponseToJSON,
  CreateWeb3StakingStakeResponse,
  CreateWeb3StakingStakeResponseFromJSON,
  CreateWeb3StakingStakeResponseToJSON,
  CreateWeb3StakingUnstakeResponse,
  CreateWeb3StakingUnstakeResponseFromJSON,
  CreateWeb3StakingUnstakeResponseToJSON,
  CreateWeb3StoreWalletImportRequest,
  CreateWeb3StoreWalletImportRequestFromJSON,
  CreateWeb3StoreWalletImportRequestToJSON,
  CreateWeb3StoreWalletRequest,
  CreateWeb3StoreWalletRequestFromJSON,
  CreateWeb3StoreWalletRequestToJSON,
  CreateWeb3StoreWalletResponse,
  CreateWeb3StoreWalletResponseFromJSON,
  CreateWeb3StoreWalletResponseToJSON,
  CreateWeb3StoreWalletSyncResponse,
  CreateWeb3StoreWalletSyncResponseFromJSON,
  CreateWeb3StoreWalletSyncResponseToJSON,
  CreateWeb3StoreWalletVerifyRequest,
  CreateWeb3StoreWalletVerifyRequestFromJSON,
  CreateWeb3StoreWalletVerifyRequestToJSON,
  CreateWeb3TokenRefreshResponse,
  CreateWeb3TokenRefreshResponseFromJSON,
  CreateWeb3TokenRefreshResponseToJSON,
  CreateWeb3TransactionRequest,
  CreateWeb3TransactionRequestFromJSON,
  CreateWeb3TransactionRequestToJSON,
  CreateWeb3TransactionResponse,
  CreateWeb3TransactionResponseFromJSON,
  CreateWeb3TransactionResponseToJSON,
  CreateWeb3WalletChallengeRequest,
  CreateWeb3WalletChallengeRequestFromJSON,
  CreateWeb3WalletChallengeRequestToJSON,
  CreateWeb3WalletChallengeResponse,
  CreateWeb3WalletChallengeResponseFromJSON,
  CreateWeb3WalletChallengeResponseToJSON,
  CreateWeb3WalletImportResponse,
  CreateWeb3WalletImportResponseFromJSON,
  CreateWeb3WalletImportResponseToJSON,
  CreateWeb3WalletSyncResponse,
  CreateWeb3WalletSyncResponseFromJSON,
  CreateWeb3WalletSyncResponseToJSON,
  CreateWeb3WalletVerifyRequest,
  CreateWeb3WalletVerifyRequestFromJSON,
  CreateWeb3WalletVerifyRequestToJSON,
  CreateWeb3WalletVerifyResponse,
  CreateWeb3WalletVerifyResponseFromJSON,
  CreateWeb3WalletVerifyResponseToJSON,
  EnabledRequest,
  EnabledRequestFromJSON,
  EnabledRequestToJSON,
  GetWeb3AuctionResponse,
  GetWeb3AuctionResponseFromJSON,
  GetWeb3AuctionResponseToJSON,
  GetWeb3BalanceResponse,
  GetWeb3BalanceResponseFromJSON,
  GetWeb3BalanceResponseToJSON,
  GetWeb3BrowseResponse,
  GetWeb3BrowseResponseFromJSON,
  GetWeb3BrowseResponseToJSON,
  GetWeb3CollectionDepthResponse,
  GetWeb3CollectionDepthResponseFromJSON,
  GetWeb3CollectionDepthResponseToJSON,
  GetWeb3CollectionInsightResponse,
  GetWeb3CollectionInsightResponseFromJSON,
  GetWeb3CollectionInsightResponseToJSON,
  GetWeb3CollectionItemResponse,
  GetWeb3CollectionItemResponseFromJSON,
  GetWeb3CollectionItemResponseToJSON,
  GetWeb3CollectionResponse,
  GetWeb3CollectionResponseFromJSON,
  GetWeb3CollectionResponseToJSON,
  GetWeb3CollectionTraitResponse,
  GetWeb3CollectionTraitResponseFromJSON,
  GetWeb3CollectionTraitResponseToJSON,
  GetWeb3CollectionTraitTokenResponse,
  GetWeb3CollectionTraitTokenResponseFromJSON,
  GetWeb3CollectionTraitTokenResponseToJSON,
  GetWeb3CollectorResponse,
  GetWeb3CollectorResponseFromJSON,
  GetWeb3CollectorResponseToJSON,
  GetWeb3CreatorResponse,
  GetWeb3CreatorResponseFromJSON,
  GetWeb3CreatorResponseToJSON,
  GetWeb3CrosslistQuoteResponse,
  GetWeb3CrosslistQuoteResponseFromJSON,
  GetWeb3CrosslistQuoteResponseToJSON,
  GetWeb3FeaturedResponse,
  GetWeb3FeaturedResponseFromJSON,
  GetWeb3FeaturedResponseToJSON,
  GetWeb3InventoryResponse,
  GetWeb3InventoryResponseFromJSON,
  GetWeb3InventoryResponseToJSON,
  GetWeb3LaunchAllowlistRootTxResponse,
  GetWeb3LaunchAllowlistRootTxResponseFromJSON,
  GetWeb3LaunchAllowlistRootTxResponseToJSON,
  GetWeb3LaunchDeployTxResponse,
  GetWeb3LaunchDeployTxResponseFromJSON,
  GetWeb3LaunchDeployTxResponseToJSON,
  GetWeb3LaunchStatResponse,
  GetWeb3LaunchStatResponseFromJSON,
  GetWeb3LaunchStatResponseToJSON,
  GetWeb3LaunchToolResponse,
  GetWeb3LaunchToolResponseFromJSON,
  GetWeb3LaunchToolResponseToJSON,
  GetWeb3OrderFulfillmentResponse,
  GetWeb3OrderFulfillmentResponseFromJSON,
  GetWeb3OrderFulfillmentResponseToJSON,
  GetWeb3Phygital2Response,
  GetWeb3Phygital2ResponseFromJSON,
  GetWeb3Phygital2ResponseToJSON,
  GetWeb3PhygitalResponse,
  GetWeb3PhygitalResponseFromJSON,
  GetWeb3PhygitalResponseToJSON,
  GetWeb3PortfolioResponse,
  GetWeb3PortfolioResponseFromJSON,
  GetWeb3PortfolioResponseToJSON,
  GetWeb3PortfolioTaxResponse,
  GetWeb3PortfolioTaxResponseFromJSON,
  GetWeb3PortfolioTaxResponseToJSON,
  GetWeb3ProfileResponse,
  GetWeb3ProfileResponseFromJSON,
  GetWeb3ProfileResponseToJSON,
  GetWeb3ResolveResponse,
  GetWeb3ResolveResponseFromJSON,
  GetWeb3ResolveResponseToJSON,
  GetWeb3SolanaCollectionTensorBidResponse,
  GetWeb3SolanaCollectionTensorBidResponseFromJSON,
  GetWeb3SolanaCollectionTensorBidResponseToJSON,
  GetWeb3StakingResponse,
  GetWeb3StakingResponseFromJSON,
  GetWeb3StakingResponseToJSON,
  GetWeb3StoreWalletNftResponse,
  GetWeb3StoreWalletNftResponseFromJSON,
  GetWeb3StoreWalletNftResponseToJSON,
  GetWeb3TokenResponse,
  GetWeb3TokenResponseFromJSON,
  GetWeb3TokenResponseToJSON,
  GetWeb3WalletHoldingResponse,
  GetWeb3WalletHoldingResponseFromJSON,
  GetWeb3WalletHoldingResponseToJSON,
  IdResponse,
  IdResponseFromJSON,
  IdResponseToJSON,
  ListWeb3ActivityResponse,
  ListWeb3ActivityResponseFromJSON,
  ListWeb3ActivityResponseToJSON,
  ListWeb3AlertsResponse,
  ListWeb3AlertsResponseFromJSON,
  ListWeb3AlertsResponseToJSON,
  ListWeb3ApprovalsResponse,
  ListWeb3ApprovalsResponseFromJSON,
  ListWeb3ApprovalsResponseToJSON,
  ListWeb3AuctionsResponse,
  ListWeb3AuctionsResponseFromJSON,
  ListWeb3AuctionsResponseToJSON,
  ListWeb3BrowseCollectionsResponse,
  ListWeb3BrowseCollectionsResponseFromJSON,
  ListWeb3BrowseCollectionsResponseToJSON,
  ListWeb3BrowseTokensResponse,
  ListWeb3BrowseTokensResponseFromJSON,
  ListWeb3BrowseTokensResponseToJSON,
  ListWeb3BundlesResponse,
  ListWeb3BundlesResponseFromJSON,
  ListWeb3BundlesResponseToJSON,
  ListWeb3CollectionHistoryResponse,
  ListWeb3CollectionHistoryResponseFromJSON,
  ListWeb3CollectionHistoryResponseToJSON,
  ListWeb3CollectionsResponse,
  ListWeb3CollectionsResponseFromJSON,
  ListWeb3CollectionsResponseToJSON,
  ListWeb3CreatorCollectionsResponse,
  ListWeb3CreatorCollectionsResponseFromJSON,
  ListWeb3CreatorCollectionsResponseToJSON,
  ListWeb3DropsResponse,
  ListWeb3DropsResponseFromJSON,
  ListWeb3DropsResponseToJSON,
  ListWeb3HolderPerksResponse,
  ListWeb3HolderPerksResponseFromJSON,
  ListWeb3HolderPerksResponseToJSON,
  ListWeb3LaunchPerksResponse,
  ListWeb3LaunchPerksResponseFromJSON,
  ListWeb3LaunchPerksResponseToJSON,
  ListWeb3LaunchesItem,
  ListWeb3LaunchesItemFromJSON,
  ListWeb3LaunchesItemToJSON,
  ListWeb3LaunchesResponse,
  ListWeb3LaunchesResponseFromJSON,
  ListWeb3LaunchesResponseToJSON,
  ListWeb3ListingsResponse,
  ListWeb3ListingsResponseFromJSON,
  ListWeb3ListingsResponseToJSON,
  ListWeb3MarketplaceKeysItem,
  ListWeb3MarketplaceKeysItemFromJSON,
  ListWeb3MarketplaceKeysItemToJSON,
  ListWeb3MarketplaceKeysResponse,
  ListWeb3MarketplaceKeysResponseFromJSON,
  ListWeb3MarketplaceKeysResponseToJSON,
  ListWeb3NftsResponse,
  ListWeb3NftsResponseFromJSON,
  ListWeb3NftsResponseToJSON,
  ListWeb3OrdersResponse,
  ListWeb3OrdersResponseFromJSON,
  ListWeb3OrdersResponseToJSON,
  ListWeb3PurchasesResponse,
  ListWeb3PurchasesResponseFromJSON,
  ListWeb3PurchasesResponseToJSON,
  ListWeb3RankingsResponse,
  ListWeb3RankingsResponseFromJSON,
  ListWeb3RankingsResponseToJSON,
  ListWeb3SalesResponse,
  ListWeb3SalesResponseFromJSON,
  ListWeb3SalesResponseToJSON,
  ListWeb3SearchResponse,
  ListWeb3SearchResponseFromJSON,
  ListWeb3SearchResponseToJSON,
  ListWeb3SearchTokensResponse,
  ListWeb3SearchTokensResponseFromJSON,
  ListWeb3SearchTokensResponseToJSON,
  ListWeb3StoreWalletBalancesResponse,
  ListWeb3StoreWalletBalancesResponseFromJSON,
  ListWeb3StoreWalletBalancesResponseToJSON,
  ListWeb3StoreWalletMarketplacesResponse,
  ListWeb3StoreWalletMarketplacesResponseFromJSON,
  ListWeb3StoreWalletMarketplacesResponseToJSON,
  ListWeb3StoreWalletsResponse,
  ListWeb3StoreWalletsResponseFromJSON,
  ListWeb3StoreWalletsResponseToJSON,
  ListWeb3WalletsResponse,
  ListWeb3WalletsResponseFromJSON,
  ListWeb3WalletsResponseToJSON,
  ListWeb3WatchlistResponse,
  ListWeb3WatchlistResponseFromJSON,
  ListWeb3WatchlistResponseToJSON,
  OkResponse,
  OkResponseFromJSON,
  OkResponseToJSON,
  OrderHashResponse,
  OrderHashResponseFromJSON,
  OrderHashResponseToJSON,
  UpdateWeb3HolderPerkRequest,
  UpdateWeb3HolderPerkRequestFromJSON,
  UpdateWeb3HolderPerkRequestToJSON,
  UpdateWeb3HolderPerkResponse,
  UpdateWeb3HolderPerkResponseFromJSON,
  UpdateWeb3HolderPerkResponseToJSON,
  UpdateWeb3LaunchAllowlistResponse,
  UpdateWeb3LaunchAllowlistResponseFromJSON,
  UpdateWeb3LaunchAllowlistResponseToJSON,
  UpdateWeb3LaunchResponse,
  UpdateWeb3LaunchResponseFromJSON,
  UpdateWeb3LaunchResponseToJSON,
  UpdateWeb3MarketplaceKeyRequest,
  UpdateWeb3MarketplaceKeyRequestFromJSON,
  UpdateWeb3MarketplaceKeyRequestToJSON,
  UpdateWeb3StoreWalletRequest,
  UpdateWeb3StoreWalletRequestFromJSON,
  UpdateWeb3StoreWalletRequestToJSON,
  UpdateWeb3StoreWalletResponse,
  UpdateWeb3StoreWalletResponseFromJSON,
  UpdateWeb3StoreWalletResponseToJSON,
  UpdateWeb3WalletResponse,
  UpdateWeb3WalletResponseFromJSON,
  UpdateWeb3WalletResponseToJSON,
} from '../models/index.ts';

export interface CreateWeb3AlertOperationRequest {
  createWeb3AlertRequest: CreateWeb3AlertRequest;
}

export interface CreateWeb3AuctionOperationRequest {
  createWeb3AuctionRequest: CreateWeb3AuctionRequest;
}

export interface CreateWeb3AuctionCancelRequest {
  id: string;
}

export interface CreateWeb3CreatorClaimOperationRequest {
  createWeb3CreatorClaimRequest: CreateWeb3CreatorClaimRequest;
}

export interface CreateWeb3CrosslistOperationRequest {
  createWeb3CrosslistRequest: CreateWeb3CrosslistRequest;
}

export interface CreateWeb3DropRemindRequest {
  id: string;
}

export interface CreateWeb3FavoriteOperationRequest {
  createWeb3FavoriteRequest: CreateWeb3FavoriteRequest;
}

export interface CreateWeb3LaunchOperationRequest {
  createWeb3LaunchRequest: CreateWeb3LaunchRequest;
}

export interface CreateWeb3LaunchAirdropRequest {
  id: string;
}

export interface CreateWeb3LaunchArtRequest {
  id: string;
}

export interface CreateWeb3LaunchConfirmDeployRequest {
  id: string;
}

export interface CreateWeb3LaunchFollowCreatorRequest {
  id: string;
}

export interface CreateWeb3LaunchRevealRequest {
  id: string;
}

export interface CreateWeb3OrderOperationRequest {
  createWeb3OrderRequest: CreateWeb3OrderRequest;
}

export interface CreateWeb3OrderCancelRequest {
  chain: string;
  hash: string;
}

export interface CreateWeb3OrderFulfillmentBatchOperationRequest {
  createWeb3OrderFulfillmentBatchRequest: CreateWeb3OrderFulfillmentBatchRequest;
}

export interface CreateWeb3PhygitalOperationRequest {
  createWeb3PhygitalRequest: CreateWeb3PhygitalRequest;
}

export interface CreateWeb3PhygitalRedeemOperationRequest {
  id: string;
  createWeb3PhygitalRedeemRequest: CreateWeb3PhygitalRedeemRequest;
}

export interface CreateWeb3PhygitalRedemptionShipOperationRequest {
  id: string;
  createWeb3PhygitalRedemptionShipRequest: CreateWeb3PhygitalRedemptionShipRequest;
}

export interface CreateWeb3RaribleDraftOperationRequest {
  createWeb3RaribleDraftRequest: CreateWeb3RaribleDraftRequest;
}

export interface CreateWeb3RaribleListingOperationRequest {
  createWeb3RaribleListingRequest: CreateWeb3RaribleListingRequest;
}

export interface CreateWeb3SolanaListTxOperationRequest {
  marketplace: CreateWeb3SolanaListTxMarketplaceEnum;
  createWeb3SolanaListTxRequest: CreateWeb3SolanaListTxRequest;
}

export interface CreateWeb3SolanaListingOperationRequest {
  marketplace: CreateWeb3SolanaListingMarketplaceEnum;
  createWeb3SolanaListingRequest: CreateWeb3SolanaListingRequest;
}

export interface CreateWeb3SolanaOfferOperationRequest {
  createWeb3SolanaOfferRequest: CreateWeb3SolanaOfferRequest;
}

export interface CreateWeb3SolanaOfferAcceptTxOperationRequest {
  hash: string;
  createWeb3SolanaOfferAcceptTxRequest: CreateWeb3SolanaOfferAcceptTxRequest;
}

export interface CreateWeb3SolanaOfferCancelTxOperationRequest {
  hash: string;
  createWeb3SolanaOfferCancelTxRequest: CreateWeb3SolanaOfferCancelTxRequest;
}

export interface CreateWeb3SolanaOfferConfirmOperationRequest {
  hash: string;
  createWeb3SolanaOfferConfirmRequest: CreateWeb3SolanaOfferConfirmRequest;
}

export interface CreateWeb3SolanaOfferTxOperationRequest {
  createWeb3SolanaOfferTxRequest: CreateWeb3SolanaOfferTxRequest;
}

export interface CreateWeb3SolanaOrderBuyTxOperationRequest {
  hash: string;
  createWeb3SolanaOrderBuyTxRequest: CreateWeb3SolanaOrderBuyTxRequest;
}

export interface CreateWeb3SolanaOrderConfirmOperationRequest {
  hash: string;
  createWeb3SolanaOrderConfirmRequest: CreateWeb3SolanaOrderConfirmRequest;
}

export interface CreateWeb3SolanaOrderDelistTxRequest {
  hash: string;
  createWeb3SolanaOfferCancelTxRequest: CreateWeb3SolanaOfferCancelTxRequest;
}

export interface CreateWeb3StoreWalletOperationRequest {
  createWeb3StoreWalletRequest: CreateWeb3StoreWalletRequest;
}

export interface CreateWeb3StoreWalletChallengeRequest {
  createWeb3WalletChallengeRequest: CreateWeb3WalletChallengeRequest;
}

export interface CreateWeb3StoreWalletImportOperationRequest {
  walletId: string;
  createWeb3StoreWalletImportRequest: CreateWeb3StoreWalletImportRequest;
}

export interface CreateWeb3StoreWalletSyncRequest {
  walletId: string;
}

export interface CreateWeb3StoreWalletVerifyOperationRequest {
  createWeb3StoreWalletVerifyRequest: CreateWeb3StoreWalletVerifyRequest;
}

export interface CreateWeb3TokenRefreshRequest {
  chain: string;
  contract: string;
  tokenId: string;
}

export interface CreateWeb3TransactionOperationRequest {
  createWeb3TransactionRequest: CreateWeb3TransactionRequest;
}

export interface CreateWeb3WalletChallengeOperationRequest {
  createWeb3WalletChallengeRequest: CreateWeb3WalletChallengeRequest;
}

export interface CreateWeb3WalletImportRequest {
  id: string;
}

export interface CreateWeb3WalletSyncRequest {
  id: string;
}

export interface CreateWeb3WalletVerifyOperationRequest {
  createWeb3WalletVerifyRequest: CreateWeb3WalletVerifyRequest;
}

export interface DeleteWeb3AlertRequest {
  id: string;
}

export interface DeleteWeb3HolderPerkRequest {
  id: string;
}

export interface DeleteWeb3LaunchRequest {
  id: string;
}

export interface DeleteWeb3LaunchFollowCreatorRequest {
  id: string;
}

export interface DeleteWeb3LaunchPerkRequest {
  id: string;
}

export interface DeleteWeb3MarketplaceKeyRequest {
  marketplace: DeleteWeb3MarketplaceKeyMarketplaceEnum;
}

export interface DeleteWeb3StoreWalletRequest {
  walletId: string;
}

export interface DeleteWeb3WalletRequest {
  id: string;
}

export interface GetWeb3AuctionRequest {
  chain: string;
  contract: string;
  tokenId: string;
}

export interface GetWeb3BrowseRequest {
  chain?: GetWeb3BrowseChainEnum;
  category?: GetWeb3BrowseCategoryEnum;
}

export interface GetWeb3CollectionRequest {
  chain: string;
  contract: string;
}

export interface GetWeb3CollectionDepthRequest {
  chain: string;
  contract: string;
}

export interface GetWeb3CollectionInsightRequest {
  chain: string;
  contract: string;
}

export interface GetWeb3CollectionItemRequest {
  chain: string;
  contract: string;
  offset?: number;
  limit?: number;
  q?: string;
  sort?: GetWeb3CollectionItemSortEnum;
  trait?: string;
  listed?: boolean;
  pageKey?: string;
}

export interface GetWeb3CollectionTraitRequest {
  chain: string;
  contract: string;
}

export interface GetWeb3CollectionTraitTokenRequest {
  chain: string;
  contract: string;
  type: string;
  value: string;
}

export interface GetWeb3CreatorRequest {
  chain: string;
  contract: string;
}

export interface GetWeb3CrosslistQuoteRequest {
  chain: GetWeb3CrosslistQuoteChainEnum;
  contract: string;
  tokenId: string;
}

export interface GetWeb3InventoryRequest {
  itemId: string;
}

export interface GetWeb3LaunchAllowlistRootTxRequest {
  id: string;
}

export interface GetWeb3LaunchDeployTxRequest {
  id: string;
}

export interface GetWeb3LaunchStatRequest {
  id: string;
}

export interface GetWeb3LaunchToolRequest {
  id: string;
}

export interface GetWeb3OrderFulfillmentRequest {
  chain: string;
  hash: string;
  tokenId?: string;
}

export interface GetWeb3PhygitalRequest {
  chain: string;
  contract: string;
  tokenId: string;
}

export interface GetWeb3PortfolioTaxRequest {
  year: number;
}

export interface GetWeb3ProfileRequest {
  address: string;
}

export interface GetWeb3ResolveRequest {
  chain: string;
  slug: string;
}

export interface GetWeb3SolanaCollectionTensorBidRequest {
  collection: string;
}

export interface GetWeb3StoreWalletHoldingRequest {
  walletId: string;
}

export interface GetWeb3TokenRequest {
  chain: string;
  contract: string;
  tokenId: string;
}

export interface GetWeb3WalletHoldingRequest {
  id: string;
}

export interface ListWeb3ActivityRequest {
  chain?: ListWeb3ActivityChainEnum;
  contract?: string;
  tokenId?: string;
  limit?: number;
}

export interface ListWeb3AuctionsRequest {
  chain?: ListWeb3AuctionsChainEnum;
  limit?: number;
}

export interface ListWeb3BrowseCollectionsRequest {
  chain?: ListWeb3BrowseCollectionsChainEnum;
  category?: ListWeb3BrowseCollectionsCategoryEnum;
  q?: string;
  sort?: ListWeb3BrowseCollectionsSortEnum;
  listed?: boolean;
  verified?: boolean;
  floorMin?: string;
  floorMax?: string;
  limit?: number;
  offset?: number;
}

export interface ListWeb3BrowseTokensRequest {
  chain?: ListWeb3BrowseTokensChainEnum;
  category?: ListWeb3BrowseTokensCategoryEnum;
  limit?: number;
}

export interface ListWeb3BundlesRequest {
  chain?: ListWeb3BundlesChainEnum;
  contract?: string;
  limit?: number;
}

export interface ListWeb3CollectionHistoryRequest {
  chain: string;
  contract: string;
  days?: number;
}

export interface ListWeb3CollectionsRequest {
  chain?: ListWeb3CollectionsChainEnum;
  limit?: number;
}

export interface ListWeb3LaunchPerksRequest {
  id: string;
}

export interface ListWeb3ListingsRequest {
  page?: number;
  limit?: number;
  chain?: ListWeb3ListingsChainEnum;
  contract?: string;
  sort?: ListWeb3ListingsSortEnum;
}

export interface ListWeb3NftsRequest {
  chain?: ListWeb3NftsChainEnum;
  walletId?: string;
  page?: number;
  limit?: number;
}

export interface ListWeb3RankingsRequest {
  window?: ListWeb3RankingsWindowEnum;
  chain?: ListWeb3RankingsChainEnum;
  category?: ListWeb3RankingsCategoryEnum;
  limit?: number;
}

export interface ListWeb3SalesRequest {
  chain?: ListWeb3SalesChainEnum;
  category?: ListWeb3SalesCategoryEnum;
  limit?: number;
  before?: string;
}

export interface ListWeb3SearchRequest {
  q: string;
}

export interface ListWeb3SearchTokensRequest {
  q: string;
}

export interface UpdateWeb3HolderPerkOperationRequest {
  updateWeb3HolderPerkRequest: UpdateWeb3HolderPerkRequest;
}

export interface UpdateWeb3LaunchRequest {
  id: string;
}

export interface UpdateWeb3LaunchAllowlistRequest {
  id: string;
}

export interface UpdateWeb3LaunchPerkRequest {
  id: string;
}

export interface UpdateWeb3MarketplaceKeyOperationRequest {
  marketplace: UpdateWeb3MarketplaceKeyMarketplaceEnum;
  updateWeb3MarketplaceKeyRequest: UpdateWeb3MarketplaceKeyRequest;
}

export interface UpdateWeb3StoreWalletOperationRequest {
  walletId: string;
  updateWeb3StoreWalletRequest: UpdateWeb3StoreWalletRequest;
}

export interface UpdateWeb3StoreWalletDefaultRequest {
  walletId: string;
}

export interface UpdateWeb3StoreWalletMarketplaceRequest {
  walletId: string;
  marketplace: UpdateWeb3StoreWalletMarketplaceMarketplaceEnum;
  enabledRequest: EnabledRequest;
}

export interface UpdateWeb3WalletRequest {
  id: string;
}

export class Web3Api extends runtime.BaseAPI {

  /**
   * Set a price alert on a token, or on a whole collection without tokenId: you are notified when one is listed at or below `price` (the chain\'s native coin). Setting it again moves the price.
   */
  async createWeb3AlertRaw(requestParameters: CreateWeb3AlertOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<IdResponse>> {
    if (requestParameters.createWeb3AlertRequest === null || requestParameters.createWeb3AlertRequest === undefined) {
      throw new runtime.RequiredError('createWeb3AlertRequest','Required parameter requestParameters.createWeb3AlertRequest was null or undefined when calling createWeb3Alert.');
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
      path: `/v1/web3/alerts`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3AlertRequestToJSON(requestParameters.createWeb3AlertRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => IdResponseFromJSON(jsonValue));
  }

  /**
   * Set a price alert on a token, or on a whole collection without tokenId: you are notified when one is listed at or below `price` (the chain\'s native coin). Setting it again moves the price.
   */
  async createWeb3Alert(requestParameters: CreateWeb3AlertOperationRequest, initOverrides?: RequestInit): Promise<IdResponse> {
    const response = await this.createWeb3AlertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start an English auction on a token in your linked wallet: `reserve` is the opening bid in the chain\'s native coin, `hours` its length (1–720). Bids must rise 5%; a late bid extends the end by 10 minutes.
   */
  async createWeb3AuctionRaw(requestParameters: CreateWeb3AuctionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3AuctionResponse>> {
    if (requestParameters.createWeb3AuctionRequest === null || requestParameters.createWeb3AuctionRequest === undefined) {
      throw new runtime.RequiredError('createWeb3AuctionRequest','Required parameter requestParameters.createWeb3AuctionRequest was null or undefined when calling createWeb3Auction.');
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
      path: `/v1/web3/auctions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3AuctionRequestToJSON(requestParameters.createWeb3AuctionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3AuctionResponseFromJSON(jsonValue));
  }

  /**
   * Start an English auction on a token in your linked wallet: `reserve` is the opening bid in the chain\'s native coin, `hours` its length (1–720). Bids must rise 5%; a late bid extends the end by 10 minutes.
   */
  async createWeb3Auction(requestParameters: CreateWeb3AuctionOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3AuctionResponse> {
    const response = await this.createWeb3AuctionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Call off your auction while it has no bids.
   */
  async createWeb3AuctionCancelRaw(requestParameters: CreateWeb3AuctionCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3AuctionCancel.');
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
      path: `/v1/web3/auctions/{id}/cancel`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Call off your auction while it has no bids.
   */
  async createWeb3AuctionCancel(requestParameters: CreateWeb3AuctionCancelRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createWeb3AuctionCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Claim an EVM collection as its creator: its owner() must be one of your verified wallets. Returns `{ chain, contract }`.
   */
  async createWeb3CreatorClaimRaw(requestParameters: CreateWeb3CreatorClaimOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3CreatorClaimResponse>> {
    if (requestParameters.createWeb3CreatorClaimRequest === null || requestParameters.createWeb3CreatorClaimRequest === undefined) {
      throw new runtime.RequiredError('createWeb3CreatorClaimRequest','Required parameter requestParameters.createWeb3CreatorClaimRequest was null or undefined when calling createWeb3CreatorClaim.');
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
      path: `/v1/web3/creator/claims`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3CreatorClaimRequestToJSON(requestParameters.createWeb3CreatorClaimRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3CreatorClaimResponseFromJSON(jsonValue));
  }

  /**
   * Claim an EVM collection as its creator: its owner() must be one of your verified wallets. Returns `{ chain, contract }`.
   */
  async createWeb3CreatorClaim(requestParameters: CreateWeb3CreatorClaimOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3CreatorClaimResponse> {
    const response = await this.createWeb3CreatorClaimRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit signed Seaport listings for several marketplaces at once (crossly, opensea); results per marketplace.
   */
  async createWeb3CrosslistRaw(requestParameters: CreateWeb3CrosslistOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3CrosslistResponse>> {
    if (requestParameters.createWeb3CrosslistRequest === null || requestParameters.createWeb3CrosslistRequest === undefined) {
      throw new runtime.RequiredError('createWeb3CrosslistRequest','Required parameter requestParameters.createWeb3CrosslistRequest was null or undefined when calling createWeb3Crosslist.');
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
      path: `/v1/web3/crosslist`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3CrosslistRequestToJSON(requestParameters.createWeb3CrosslistRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3CrosslistResponseFromJSON(jsonValue));
  }

  /**
   * Submit signed Seaport listings for several marketplaces at once (crossly, opensea); results per marketplace.
   */
  async createWeb3Crosslist(requestParameters: CreateWeb3CrosslistOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3CrosslistResponse> {
    const response = await this.createWeb3CrosslistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn the 15-minute reminder for a drop on, or off if it already is. Returns `{ remindMe }`.
   */
  async createWeb3DropRemindRaw(requestParameters: CreateWeb3DropRemindRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3DropRemindResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3DropRemind.');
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
      path: `/v1/web3/drops/{id}/remind`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3DropRemindResponseFromJSON(jsonValue));
  }

  /**
   * Turn the 15-minute reminder for a drop on, or off if it already is. Returns `{ remindMe }`.
   */
  async createWeb3DropRemind(requestParameters: CreateWeb3DropRemindRequest, initOverrides?: RequestInit): Promise<CreateWeb3DropRemindResponse> {
    const response = await this.createWeb3DropRemindRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Favourite an NFT, or unfavourite it if it already is. Returns `{ favorited }`.
   */
  async createWeb3FavoriteRaw(requestParameters: CreateWeb3FavoriteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3FavoriteResponse>> {
    if (requestParameters.createWeb3FavoriteRequest === null || requestParameters.createWeb3FavoriteRequest === undefined) {
      throw new runtime.RequiredError('createWeb3FavoriteRequest','Required parameter requestParameters.createWeb3FavoriteRequest was null or undefined when calling createWeb3Favorite.');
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
      path: `/v1/web3/favorites`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3FavoriteRequestToJSON(requestParameters.createWeb3FavoriteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3FavoriteResponseFromJSON(jsonValue));
  }

  /**
   * Favourite an NFT, or unfavourite it if it already is. Returns `{ favorited }`.
   */
  async createWeb3Favorite(requestParameters: CreateWeb3FavoriteOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3FavoriteResponse> {
    const response = await this.createWeb3FavoriteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draft a launchpad collection: name, symbol, supply, mint price (wei of the chain’s native currency), schedule, optional holder phase and royalty. Crossly takes 5% of each mint inside the contract.
   */
  async createWeb3LaunchRaw(requestParameters: CreateWeb3LaunchOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3LaunchesItem>> {
    if (requestParameters.createWeb3LaunchRequest === null || requestParameters.createWeb3LaunchRequest === undefined) {
      throw new runtime.RequiredError('createWeb3LaunchRequest','Required parameter requestParameters.createWeb3LaunchRequest was null or undefined when calling createWeb3Launch.');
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
      path: `/v1/web3/launches`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3LaunchRequestToJSON(requestParameters.createWeb3LaunchRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3LaunchesItemFromJSON(jsonValue));
  }

  /**
   * Draft a launchpad collection: name, symbol, supply, mint price (wei of the chain’s native currency), schedule, optional holder phase and royalty. Crossly takes 5% of each mint inside the contract.
   */
  async createWeb3Launch(requestParameters: CreateWeb3LaunchOperationRequest, initOverrides?: RequestInit): Promise<ListWeb3LaunchesItem> {
    const response = await this.createWeb3LaunchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Plan an airdrop (one free NFT each, up to 500) to `addresses` and/or the holders of `holdersOf`. Returns the transactions for the owner wallet; no payment moves.
   */
  async createWeb3LaunchAirdropRaw(requestParameters: CreateWeb3LaunchAirdropRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchAirdropResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3LaunchAirdrop.');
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
      path: `/v1/web3/launches/{id}/airdrop`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchAirdropResponseFromJSON(jsonValue));
  }

  /**
   * Plan an airdrop (one free NFT each, up to 500) to `addresses` and/or the holders of `holdersOf`. Returns the transactions for the owner wallet; no payment moves.
   */
  async createWeb3LaunchAirdrop(requestParameters: CreateWeb3LaunchAirdropRequest, initOverrides?: RequestInit): Promise<CreateWeb3LaunchAirdropResponse> {
    const response = await this.createWeb3LaunchAirdropRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Append per-token art (image URL, name, traits), up to the supply, before the reveal. Returns `{ count }`.
   */
  async createWeb3LaunchArtRaw(requestParameters: CreateWeb3LaunchArtRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchArtResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3LaunchArt.');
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
      path: `/v1/web3/launches/{id}/art`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchArtResponseFromJSON(jsonValue));
  }

  /**
   * Append per-token art (image URL, name, traits), up to the supply, before the reveal. Returns `{ count }`.
   */
  async createWeb3LaunchArt(requestParameters: CreateWeb3LaunchArtRequest, initOverrides?: RequestInit): Promise<CreateWeb3LaunchArtResponse> {
    const response = await this.createWeb3LaunchArtRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Confirm a sent deploy transaction: the contract must be the Crossly launch contract with this draft’s settings; it then goes live.
   */
  async createWeb3LaunchConfirmDeployRaw(requestParameters: CreateWeb3LaunchConfirmDeployRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3LaunchesItem>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3LaunchConfirmDeploy.');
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
      path: `/v1/web3/launches/{id}/confirm-deploy`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3LaunchesItemFromJSON(jsonValue));
  }

  /**
   * Confirm a sent deploy transaction: the contract must be the Crossly launch contract with this draft’s settings; it then goes live.
   */
  async createWeb3LaunchConfirmDeploy(requestParameters: CreateWeb3LaunchConfirmDeployRequest, initOverrides?: RequestInit): Promise<ListWeb3LaunchesItem> {
    const response = await this.createWeb3LaunchConfirmDeployRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Follow the creator of a launch: their launches are announced to you, and again when each opens. Returns `{ following }`.
   */
  async createWeb3LaunchFollowCreatorRaw(requestParameters: CreateWeb3LaunchFollowCreatorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchFollowCreatorResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3LaunchFollowCreator.');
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
      path: `/v1/web3/launches/{id}/follow-creator`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchFollowCreatorResponseFromJSON(jsonValue));
  }

  /**
   * Follow the creator of a launch: their launches are announced to you, and again when each opens. Returns `{ following }`.
   */
  async createWeb3LaunchFollowCreator(requestParameters: CreateWeb3LaunchFollowCreatorRequest, initOverrides?: RequestInit): Promise<CreateWeb3LaunchFollowCreatorResponse> {
    const response = await this.createWeb3LaunchFollowCreatorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Reveal the art: one random offset maps every token to its asset for good. Returns `{ revealedAt }`.
   */
  async createWeb3LaunchRevealRaw(requestParameters: CreateWeb3LaunchRevealRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchRevealResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3LaunchReveal.');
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
      path: `/v1/web3/launches/{id}/reveal`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchRevealResponseFromJSON(jsonValue));
  }

  /**
   * Reveal the art: one random offset maps every token to its asset for good. Returns `{ revealedAt }`.
   */
  async createWeb3LaunchReveal(requestParameters: CreateWeb3LaunchRevealRequest, initOverrides?: RequestInit): Promise<CreateWeb3LaunchRevealResponse> {
    const response = await this.createWeb3LaunchRevealRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Place a signed Seaport 1.6 order (listing, offer or collection offer) in the Crossly book.
   */
  async createWeb3OrderRaw(requestParameters: CreateWeb3OrderOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3OrderResponse>> {
    if (requestParameters.createWeb3OrderRequest === null || requestParameters.createWeb3OrderRequest === undefined) {
      throw new runtime.RequiredError('createWeb3OrderRequest','Required parameter requestParameters.createWeb3OrderRequest was null or undefined when calling createWeb3Order.');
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
      path: `/v1/web3/orders`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3OrderRequestToJSON(requestParameters.createWeb3OrderRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3OrderResponseFromJSON(jsonValue));
  }

  /**
   * Place a signed Seaport 1.6 order (listing, offer or collection offer) in the Crossly book.
   */
  async createWeb3Order(requestParameters: CreateWeb3OrderOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3OrderResponse> {
    const response = await this.createWeb3OrderRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Take one of your orders out of the Crossly book.
   */
  async createWeb3OrderCancelRaw(requestParameters: CreateWeb3OrderCancelRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling createWeb3OrderCancel.');
    }

    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3OrderCancel.');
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
      path: `/v1/web3/orders/{chain}/{hash}/cancel`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Take one of your orders out of the Crossly book.
   */
  async createWeb3OrderCancel(requestParameters: CreateWeb3OrderCancelRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createWeb3OrderCancelRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Fulfilments for sweeping several listings in one Seaport transaction; unfillable ones are skipped with a reason.
   */
  async createWeb3OrderFulfillmentBatchRaw(requestParameters: CreateWeb3OrderFulfillmentBatchOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3OrderFulfillmentBatchResponse>> {
    if (requestParameters.createWeb3OrderFulfillmentBatchRequest === null || requestParameters.createWeb3OrderFulfillmentBatchRequest === undefined) {
      throw new runtime.RequiredError('createWeb3OrderFulfillmentBatchRequest','Required parameter requestParameters.createWeb3OrderFulfillmentBatchRequest was null or undefined when calling createWeb3OrderFulfillmentBatch.');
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
      path: `/v1/web3/orders/fulfillment-batch`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3OrderFulfillmentBatchRequestToJSON(requestParameters.createWeb3OrderFulfillmentBatchRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3OrderFulfillmentBatchResponseFromJSON(jsonValue));
  }

  /**
   * Fulfilments for sweeping several listings in one Seaport transaction; unfillable ones are skipped with a reason.
   */
  async createWeb3OrderFulfillmentBatch(requestParameters: CreateWeb3OrderFulfillmentBatchOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3OrderFulfillmentBatchResponse> {
    const response = await this.createWeb3OrderFulfillmentBatchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make an NFT you hold redeemable for one of your physical inventory items.
   */
  async createWeb3PhygitalRaw(requestParameters: CreateWeb3PhygitalOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3PhygitalResponse>> {
    if (requestParameters.createWeb3PhygitalRequest === null || requestParameters.createWeb3PhygitalRequest === undefined) {
      throw new runtime.RequiredError('createWeb3PhygitalRequest','Required parameter requestParameters.createWeb3PhygitalRequest was null or undefined when calling createWeb3Phygital.');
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
      path: `/v1/web3/phygitals`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3PhygitalRequestToJSON(requestParameters.createWeb3PhygitalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3PhygitalResponseFromJSON(jsonValue));
  }

  /**
   * Make an NFT you hold redeemable for one of your physical inventory items.
   */
  async createWeb3Phygital(requestParameters: CreateWeb3PhygitalOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3PhygitalResponse> {
    const response = await this.createWeb3PhygitalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Redeem a phygital you hold (checked on-chain) for its physical item, with a shipping address. Once per phygital.
   */
  async createWeb3PhygitalRedeemRaw(requestParameters: CreateWeb3PhygitalRedeemOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3PhygitalRedeemResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3PhygitalRedeem.');
    }

    if (requestParameters.createWeb3PhygitalRedeemRequest === null || requestParameters.createWeb3PhygitalRedeemRequest === undefined) {
      throw new runtime.RequiredError('createWeb3PhygitalRedeemRequest','Required parameter requestParameters.createWeb3PhygitalRedeemRequest was null or undefined when calling createWeb3PhygitalRedeem.');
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
      path: `/v1/web3/phygitals/{id}/redeem`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3PhygitalRedeemRequestToJSON(requestParameters.createWeb3PhygitalRedeemRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3PhygitalRedeemResponseFromJSON(jsonValue));
  }

  /**
   * Redeem a phygital you hold (checked on-chain) for its physical item, with a shipping address. Once per phygital.
   */
  async createWeb3PhygitalRedeem(requestParameters: CreateWeb3PhygitalRedeemOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3PhygitalRedeemResponse> {
    const response = await this.createWeb3PhygitalRedeemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Mark a redemption shipped with its carrier and tracking number; the redeemer is notified.
   */
  async createWeb3PhygitalRedemptionShipRaw(requestParameters: CreateWeb3PhygitalRedemptionShipOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3PhygitalRedemptionShip.');
    }

    if (requestParameters.createWeb3PhygitalRedemptionShipRequest === null || requestParameters.createWeb3PhygitalRedemptionShipRequest === undefined) {
      throw new runtime.RequiredError('createWeb3PhygitalRedemptionShipRequest','Required parameter requestParameters.createWeb3PhygitalRedemptionShipRequest was null or undefined when calling createWeb3PhygitalRedemptionShip.');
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
      path: `/v1/web3/phygitals/redemptions/{id}/ship`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3PhygitalRedemptionShipRequestToJSON(requestParameters.createWeb3PhygitalRedemptionShipRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Mark a redemption shipped with its carrier and tracking number; the redeemer is notified.
   */
  async createWeb3PhygitalRedemptionShip(requestParameters: CreateWeb3PhygitalRedemptionShipOperationRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.createWeb3PhygitalRedemptionShipRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Draft a Rarible V2 listing for an NFT in your linked wallet: the EIP-712 order to sign and whether Rarible\'s transfer proxy is approved.
   */
  async createWeb3RaribleDraftRaw(requestParameters: CreateWeb3RaribleDraftOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3RaribleDraftResponse>> {
    if (requestParameters.createWeb3RaribleDraftRequest === null || requestParameters.createWeb3RaribleDraftRequest === undefined) {
      throw new runtime.RequiredError('createWeb3RaribleDraftRequest','Required parameter requestParameters.createWeb3RaribleDraftRequest was null or undefined when calling createWeb3RaribleDraft.');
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
      path: `/v1/web3/rarible/draft`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3RaribleDraftRequestToJSON(requestParameters.createWeb3RaribleDraftRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3RaribleDraftResponseFromJSON(jsonValue));
  }

  /**
   * Draft a Rarible V2 listing for an NFT in your linked wallet: the EIP-712 order to sign and whether Rarible\'s transfer proxy is approved.
   */
  async createWeb3RaribleDraft(requestParameters: CreateWeb3RaribleDraftOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3RaribleDraftResponse> {
    const response = await this.createWeb3RaribleDraftRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Submit a signed Rarible V2 listing: the signature is verified, then the order is posted to Rarible and recorded.
   */
  async createWeb3RaribleListingRaw(requestParameters: CreateWeb3RaribleListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OrderHashResponse>> {
    if (requestParameters.createWeb3RaribleListingRequest === null || requestParameters.createWeb3RaribleListingRequest === undefined) {
      throw new runtime.RequiredError('createWeb3RaribleListingRequest','Required parameter requestParameters.createWeb3RaribleListingRequest was null or undefined when calling createWeb3RaribleListing.');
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
      path: `/v1/web3/rarible/listings`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3RaribleListingRequestToJSON(requestParameters.createWeb3RaribleListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OrderHashResponseFromJSON(jsonValue));
  }

  /**
   * Submit a signed Rarible V2 listing: the signature is verified, then the order is posted to Rarible and recorded.
   */
  async createWeb3RaribleListing(requestParameters: CreateWeb3RaribleListingOperationRequest, initOverrides?: RequestInit): Promise<OrderHashResponse> {
    const response = await this.createWeb3RaribleListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build an unsigned listing transaction on the Crossly book, Tensor or Magic Eden for a Solana NFT in your linked wallet.
   */
  async createWeb3SolanaListTxRaw(requestParameters: CreateWeb3SolanaListTxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaListTxResponse>> {
    if (requestParameters.marketplace === null || requestParameters.marketplace === undefined) {
      throw new runtime.RequiredError('marketplace','Required parameter requestParameters.marketplace was null or undefined when calling createWeb3SolanaListTx.');
    }

    if (requestParameters.createWeb3SolanaListTxRequest === null || requestParameters.createWeb3SolanaListTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaListTxRequest','Required parameter requestParameters.createWeb3SolanaListTxRequest was null or undefined when calling createWeb3SolanaListTx.');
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
      path: `/v1/web3/solana/{marketplace}/list-tx`.replace(`{${"marketplace"}}`, encodeURIComponent(String(requestParameters.marketplace))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaListTxRequestToJSON(requestParameters.createWeb3SolanaListTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaListTxResponseFromJSON(jsonValue));
  }

  /**
   * Build an unsigned listing transaction on the Crossly book, Tensor or Magic Eden for a Solana NFT in your linked wallet.
   */
  async createWeb3SolanaListTx(requestParameters: CreateWeb3SolanaListTxOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaListTxResponse> {
    const response = await this.createWeb3SolanaListTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record a Crossly-book, Tensor or Magic Eden listing your wallet sent (read back from the chain first).
   */
  async createWeb3SolanaListingRaw(requestParameters: CreateWeb3SolanaListingOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OrderHashResponse>> {
    if (requestParameters.marketplace === null || requestParameters.marketplace === undefined) {
      throw new runtime.RequiredError('marketplace','Required parameter requestParameters.marketplace was null or undefined when calling createWeb3SolanaListing.');
    }

    if (requestParameters.createWeb3SolanaListingRequest === null || requestParameters.createWeb3SolanaListingRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaListingRequest','Required parameter requestParameters.createWeb3SolanaListingRequest was null or undefined when calling createWeb3SolanaListing.');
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
      path: `/v1/web3/solana/{marketplace}/listings`.replace(`{${"marketplace"}}`, encodeURIComponent(String(requestParameters.marketplace))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaListingRequestToJSON(requestParameters.createWeb3SolanaListingRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OrderHashResponseFromJSON(jsonValue));
  }

  /**
   * Record a Crossly-book, Tensor or Magic Eden listing your wallet sent (read back from the chain first).
   */
  async createWeb3SolanaListing(requestParameters: CreateWeb3SolanaListingOperationRequest, initOverrides?: RequestInit): Promise<OrderHashResponse> {
    const response = await this.createWeb3SolanaListingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Record a sent bid; it is recorded only once its trade state exists on chain.
   */
  async createWeb3SolanaOfferRaw(requestParameters: CreateWeb3SolanaOfferOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OrderHashResponse>> {
    if (requestParameters.createWeb3SolanaOfferRequest === null || requestParameters.createWeb3SolanaOfferRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferRequest','Required parameter requestParameters.createWeb3SolanaOfferRequest was null or undefined when calling createWeb3SolanaOffer.');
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
      path: `/v1/web3/solana/offers`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferRequestToJSON(requestParameters.createWeb3SolanaOfferRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OrderHashResponseFromJSON(jsonValue));
  }

  /**
   * Record a sent bid; it is recorded only once its trade state exists on chain.
   */
  async createWeb3SolanaOffer(requestParameters: CreateWeb3SolanaOfferOperationRequest, initOverrides?: RequestInit): Promise<OrderHashResponse> {
    const response = await this.createWeb3SolanaOfferRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build the sale into a bid from your linked wallet that holds the NFT (sell + execute_sale, one transaction).
   */
  async createWeb3SolanaOfferAcceptTxRaw(requestParameters: CreateWeb3SolanaOfferAcceptTxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaListTxResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOfferAcceptTx.');
    }

    if (requestParameters.createWeb3SolanaOfferAcceptTxRequest === null || requestParameters.createWeb3SolanaOfferAcceptTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferAcceptTxRequest','Required parameter requestParameters.createWeb3SolanaOfferAcceptTxRequest was null or undefined when calling createWeb3SolanaOfferAcceptTx.');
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
      path: `/v1/web3/solana/offers/{hash}/accept-tx`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferAcceptTxRequestToJSON(requestParameters.createWeb3SolanaOfferAcceptTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaListTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the sale into a bid from your linked wallet that holds the NFT (sell + execute_sale, one transaction).
   */
  async createWeb3SolanaOfferAcceptTx(requestParameters: CreateWeb3SolanaOfferAcceptTxOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaListTxResponse> {
    const response = await this.createWeb3SolanaOfferAcceptTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build the cancel of your bid: the SOL your other bids do not need comes back.
   */
  async createWeb3SolanaOfferCancelTxRaw(requestParameters: CreateWeb3SolanaOfferCancelTxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaListTxResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOfferCancelTx.');
    }

    if (requestParameters.createWeb3SolanaOfferCancelTxRequest === null || requestParameters.createWeb3SolanaOfferCancelTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferCancelTxRequest','Required parameter requestParameters.createWeb3SolanaOfferCancelTxRequest was null or undefined when calling createWeb3SolanaOfferCancelTx.');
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
      path: `/v1/web3/solana/offers/{hash}/cancel-tx`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferCancelTxRequestToJSON(requestParameters.createWeb3SolanaOfferCancelTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaListTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the cancel of your bid: the SOL your other bids do not need comes back.
   */
  async createWeb3SolanaOfferCancelTx(requestParameters: CreateWeb3SolanaOfferCancelTxOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaListTxResponse> {
    const response = await this.createWeb3SolanaOfferCancelTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a sent accept or cancel once the chain shows the bid closed.
   */
  async createWeb3SolanaOfferConfirmRaw(requestParameters: CreateWeb3SolanaOfferConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaOfferConfirmResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOfferConfirm.');
    }

    if (requestParameters.createWeb3SolanaOfferConfirmRequest === null || requestParameters.createWeb3SolanaOfferConfirmRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferConfirmRequest','Required parameter requestParameters.createWeb3SolanaOfferConfirmRequest was null or undefined when calling createWeb3SolanaOfferConfirm.');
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
      path: `/v1/web3/solana/offers/{hash}/confirm`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferConfirmRequestToJSON(requestParameters.createWeb3SolanaOfferConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaOfferConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Apply a sent accept or cancel once the chain shows the bid closed.
   */
  async createWeb3SolanaOfferConfirm(requestParameters: CreateWeb3SolanaOfferConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaOfferConfirmResponse> {
    const response = await this.createWeb3SolanaOfferConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build a bid on a Solana NFT on Crossly\'s book for your linked wallet to sign; the SOL goes into your Auction House escrow.
   */
  async createWeb3SolanaOfferTxRaw(requestParameters: CreateWeb3SolanaOfferTxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaOfferTxResponse>> {
    if (requestParameters.createWeb3SolanaOfferTxRequest === null || requestParameters.createWeb3SolanaOfferTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferTxRequest','Required parameter requestParameters.createWeb3SolanaOfferTxRequest was null or undefined when calling createWeb3SolanaOfferTx.');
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
      path: `/v1/web3/solana/offers/tx`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferTxRequestToJSON(requestParameters.createWeb3SolanaOfferTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaOfferTxResponseFromJSON(jsonValue));
  }

  /**
   * Build a bid on a Solana NFT on Crossly\'s book for your linked wallet to sign; the SOL goes into your Auction House escrow.
   */
  async createWeb3SolanaOfferTx(requestParameters: CreateWeb3SolanaOfferTxOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaOfferTxResponse> {
    const response = await this.createWeb3SolanaOfferTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build the unsigned transaction that buys a Solana listing (price capped at the listed price).
   */
  async createWeb3SolanaOrderBuyTxRaw(requestParameters: CreateWeb3SolanaOrderBuyTxOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaOrderBuyTxResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOrderBuyTx.');
    }

    if (requestParameters.createWeb3SolanaOrderBuyTxRequest === null || requestParameters.createWeb3SolanaOrderBuyTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOrderBuyTxRequest','Required parameter requestParameters.createWeb3SolanaOrderBuyTxRequest was null or undefined when calling createWeb3SolanaOrderBuyTx.');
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
      path: `/v1/web3/solana/orders/{hash}/buy-tx`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOrderBuyTxRequestToJSON(requestParameters.createWeb3SolanaOrderBuyTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaOrderBuyTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the unsigned transaction that buys a Solana listing (price capped at the listed price).
   */
  async createWeb3SolanaOrderBuyTx(requestParameters: CreateWeb3SolanaOrderBuyTxOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaOrderBuyTxResponse> {
    const response = await this.createWeb3SolanaOrderBuyTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a sent Solana buy or delist to the book (the transaction is read back from the chain).
   */
  async createWeb3SolanaOrderConfirmRaw(requestParameters: CreateWeb3SolanaOrderConfirmOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaOfferConfirmResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOrderConfirm.');
    }

    if (requestParameters.createWeb3SolanaOrderConfirmRequest === null || requestParameters.createWeb3SolanaOrderConfirmRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOrderConfirmRequest','Required parameter requestParameters.createWeb3SolanaOrderConfirmRequest was null or undefined when calling createWeb3SolanaOrderConfirm.');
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
      path: `/v1/web3/solana/orders/{hash}/confirm`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOrderConfirmRequestToJSON(requestParameters.createWeb3SolanaOrderConfirmRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaOfferConfirmResponseFromJSON(jsonValue));
  }

  /**
   * Apply a sent Solana buy or delist to the book (the transaction is read back from the chain).
   */
  async createWeb3SolanaOrderConfirm(requestParameters: CreateWeb3SolanaOrderConfirmOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaOfferConfirmResponse> {
    const response = await this.createWeb3SolanaOrderConfirmRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build the unsigned transaction that takes your Solana listing down.
   */
  async createWeb3SolanaOrderDelistTxRaw(requestParameters: CreateWeb3SolanaOrderDelistTxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaListTxResponse>> {
    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling createWeb3SolanaOrderDelistTx.');
    }

    if (requestParameters.createWeb3SolanaOfferCancelTxRequest === null || requestParameters.createWeb3SolanaOfferCancelTxRequest === undefined) {
      throw new runtime.RequiredError('createWeb3SolanaOfferCancelTxRequest','Required parameter requestParameters.createWeb3SolanaOfferCancelTxRequest was null or undefined when calling createWeb3SolanaOrderDelistTx.');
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
      path: `/v1/web3/solana/orders/{hash}/delist-tx`.replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3SolanaOfferCancelTxRequestToJSON(requestParameters.createWeb3SolanaOfferCancelTxRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaListTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the unsigned transaction that takes your Solana listing down.
   */
  async createWeb3SolanaOrderDelistTx(requestParameters: CreateWeb3SolanaOrderDelistTxRequest, initOverrides?: RequestInit): Promise<CreateWeb3SolanaListTxResponse> {
    const response = await this.createWeb3SolanaOrderDelistTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Build the transaction that sells your NFT into a Tensor bid, never below `minLamports`.
   */
  async createWeb3SolanaTensorBidAcceptTxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaTensorBidPlaceTxResponse>> {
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
      path: `/v1/web3/solana/tensor-bids/accept-tx`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the transaction that sells your NFT into a Tensor bid, never below `minLamports`.
   */
  async createWeb3SolanaTensorBidAcceptTx(initOverrides?: RequestInit): Promise<CreateWeb3SolanaTensorBidPlaceTxResponse> {
    const response = await this.createWeb3SolanaTensorBidAcceptTxRaw(initOverrides);
    return await response.value();
  }

  /**
   * Build the transaction that cancels your Tensor bid.
   */
  async createWeb3SolanaTensorBidCancelTxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaTensorBidPlaceTxResponse>> {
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
      path: `/v1/web3/solana/tensor-bids/cancel-tx`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON(jsonValue));
  }

  /**
   * Build the transaction that cancels your Tensor bid.
   */
  async createWeb3SolanaTensorBidCancelTx(initOverrides?: RequestInit): Promise<CreateWeb3SolanaTensorBidPlaceTxResponse> {
    const response = await this.createWeb3SolanaTensorBidCancelTxRaw(initOverrides);
    return await response.value();
  }

  /**
   * After your wallet’s Tensor transaction confirms: `action` place, cancel or accept, with its `signature` and the `wallet` that signed. Checked on chain, then recorded in your Activity. Accept needs listings:write; place and cancel need buyer:offers:write.
   */
  async createWeb3SolanaTensorBidConfirmRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaTensorBidConfirmResponse>> {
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
      path: `/v1/web3/solana/tensor-bids/confirm`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaTensorBidConfirmResponseFromJSON(jsonValue));
  }

  /**
   * After your wallet’s Tensor transaction confirms: `action` place, cancel or accept, with its `signature` and the `wallet` that signed. Checked on chain, then recorded in your Activity. Accept needs listings:write; place and cancel need buyer:offers:write.
   */
  async createWeb3SolanaTensorBidConfirm(initOverrides?: RequestInit): Promise<CreateWeb3SolanaTensorBidConfirmResponse> {
    const response = await this.createWeb3SolanaTensorBidConfirmRaw(initOverrides);
    return await response.value();
  }

  /**
   * Build a Tensor collection bid (or trait bid with `trait`) for your Solana wallet to sign. Price in lamports.
   */
  async createWeb3SolanaTensorBidPlaceTxRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3SolanaTensorBidPlaceTxResponse>> {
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
      path: `/v1/web3/solana/tensor-bids/place-tx`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON(jsonValue));
  }

  /**
   * Build a Tensor collection bid (or trait bid with `trait`) for your Solana wallet to sign. Price in lamports.
   */
  async createWeb3SolanaTensorBidPlaceTx(initOverrides?: RequestInit): Promise<CreateWeb3SolanaTensorBidPlaceTxResponse> {
    const response = await this.createWeb3SolanaTensorBidPlaceTxRaw(initOverrides);
    return await response.value();
  }

  /**
   * Lock earned CBX (`baseUnits`, a string) into the best tier it reaches. 409 while a stake or unstake is in progress.
   */
  async createWeb3StakingStakeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3StakingStakeResponse>> {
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
      path: `/v1/web3/staking/stake`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3StakingStakeResponseFromJSON(jsonValue));
  }

  /**
   * Lock earned CBX (`baseUnits`, a string) into the best tier it reaches. 409 while a stake or unstake is in progress.
   */
  async createWeb3StakingStake(initOverrides?: RequestInit): Promise<CreateWeb3StakingStakeResponse> {
    const response = await this.createWeb3StakingStakeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Start unstaking: the earn boost stops now, the tokens release when the tier’s cooldown ends. Returns `{ unlocksAt, cooldownDays }`.
   */
  async createWeb3StakingUnstakeRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3StakingUnstakeResponse>> {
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
      path: `/v1/web3/staking/unstake`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3StakingUnstakeResponseFromJSON(jsonValue));
  }

  /**
   * Start unstaking: the earn boost stops now, the tokens release when the tier’s cooldown ends. Returns `{ unlocksAt, cooldownDays }`.
   */
  async createWeb3StakingUnstake(initOverrides?: RequestInit): Promise<CreateWeb3StakingUnstakeResponse> {
    const response = await this.createWeb3StakingUnstakeRaw(initOverrides);
    return await response.value();
  }

  /**
   * Link one of your verified wallets to the store so it sells NFTs from it and is paid into it.
   */
  async createWeb3StoreWalletRaw(requestParameters: CreateWeb3StoreWalletOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3StoreWalletResponse>> {
    if (requestParameters.createWeb3StoreWalletRequest === null || requestParameters.createWeb3StoreWalletRequest === undefined) {
      throw new runtime.RequiredError('createWeb3StoreWalletRequest','Required parameter requestParameters.createWeb3StoreWalletRequest was null or undefined when calling createWeb3StoreWallet.');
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
      path: `/v1/web3/store-wallets`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3StoreWalletRequestToJSON(requestParameters.createWeb3StoreWalletRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3StoreWalletResponseFromJSON(jsonValue));
  }

  /**
   * Link one of your verified wallets to the store so it sells NFTs from it and is paid into it.
   */
  async createWeb3StoreWallet(requestParameters: CreateWeb3StoreWalletOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3StoreWalletResponse> {
    const response = await this.createWeb3StoreWalletRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start adding a selling wallet to the store: the message the wallet signs.
   */
  async createWeb3StoreWalletChallengeRaw(requestParameters: CreateWeb3StoreWalletChallengeRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletChallengeResponse>> {
    if (requestParameters.createWeb3WalletChallengeRequest === null || requestParameters.createWeb3WalletChallengeRequest === undefined) {
      throw new runtime.RequiredError('createWeb3WalletChallengeRequest','Required parameter requestParameters.createWeb3WalletChallengeRequest was null or undefined when calling createWeb3StoreWalletChallenge.');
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
      path: `/v1/web3/store-wallets/challenge`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3WalletChallengeRequestToJSON(requestParameters.createWeb3WalletChallengeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletChallengeResponseFromJSON(jsonValue));
  }

  /**
   * Start adding a selling wallet to the store: the message the wallet signs.
   */
  async createWeb3StoreWalletChallenge(requestParameters: CreateWeb3StoreWalletChallengeRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletChallengeResponse> {
    const response = await this.createWeb3StoreWalletChallengeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add picked NFTs (`tokens: [{ chain, contract, tokenId }]`) from a store wallet to inventory.
   */
  async createWeb3StoreWalletImportRaw(requestParameters: CreateWeb3StoreWalletImportOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletImportResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling createWeb3StoreWalletImport.');
    }

    if (requestParameters.createWeb3StoreWalletImportRequest === null || requestParameters.createWeb3StoreWalletImportRequest === undefined) {
      throw new runtime.RequiredError('createWeb3StoreWalletImportRequest','Required parameter requestParameters.createWeb3StoreWalletImportRequest was null or undefined when calling createWeb3StoreWalletImport.');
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
      path: `/v1/web3/store-wallets/{walletId}/import`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3StoreWalletImportRequestToJSON(requestParameters.createWeb3StoreWalletImportRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletImportResponseFromJSON(jsonValue));
  }

  /**
   * Add picked NFTs (`tokens: [{ chain, contract, tokenId }]`) from a store wallet to inventory.
   */
  async createWeb3StoreWalletImport(requestParameters: CreateWeb3StoreWalletImportOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletImportResponse> {
    const response = await this.createWeb3StoreWalletImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Sync a store wallet: refresh its NFTs in inventory; new ones are added when the store\'s link auto-imports.
   */
  async createWeb3StoreWalletSyncRaw(requestParameters: CreateWeb3StoreWalletSyncRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3StoreWalletSyncResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling createWeb3StoreWalletSync.');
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
      path: `/v1/web3/store-wallets/{walletId}/sync`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3StoreWalletSyncResponseFromJSON(jsonValue));
  }

  /**
   * Sync a store wallet: refresh its NFTs in inventory; new ones are added when the store\'s link auto-imports.
   */
  async createWeb3StoreWalletSync(requestParameters: CreateWeb3StoreWalletSyncRequest, initOverrides?: RequestInit): Promise<CreateWeb3StoreWalletSyncResponse> {
    const response = await this.createWeb3StoreWalletSyncRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Finish adding a selling wallet: verify its signature and link it to the store.
   */
  async createWeb3StoreWalletVerifyRaw(requestParameters: CreateWeb3StoreWalletVerifyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3StoreWalletResponse>> {
    if (requestParameters.createWeb3StoreWalletVerifyRequest === null || requestParameters.createWeb3StoreWalletVerifyRequest === undefined) {
      throw new runtime.RequiredError('createWeb3StoreWalletVerifyRequest','Required parameter requestParameters.createWeb3StoreWalletVerifyRequest was null or undefined when calling createWeb3StoreWalletVerify.');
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
      path: `/v1/web3/store-wallets/verify`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3StoreWalletVerifyRequestToJSON(requestParameters.createWeb3StoreWalletVerifyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3StoreWalletResponseFromJSON(jsonValue));
  }

  /**
   * Finish adding a selling wallet: verify its signature and link it to the store.
   */
  async createWeb3StoreWalletVerify(requestParameters: CreateWeb3StoreWalletVerifyOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3StoreWalletResponse> {
    const response = await this.createWeb3StoreWalletVerifyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Re-read a token\'s metadata from the chain\'s provider (name, traits, image — a new image is copied to Crossly\'s CDN). Once per token per 10 minutes.
   */
  async createWeb3TokenRefreshRaw(requestParameters: CreateWeb3TokenRefreshRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3TokenRefreshResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling createWeb3TokenRefresh.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling createWeb3TokenRefresh.');
    }

    if (requestParameters.tokenId === null || requestParameters.tokenId === undefined) {
      throw new runtime.RequiredError('tokenId','Required parameter requestParameters.tokenId was null or undefined when calling createWeb3TokenRefresh.');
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
      path: `/v1/web3/tokens/{chain}/{contract}/{tokenId}/refresh`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))).replace(`{${"tokenId"}}`, encodeURIComponent(String(requestParameters.tokenId))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3TokenRefreshResponseFromJSON(jsonValue));
  }

  /**
   * Re-read a token\'s metadata from the chain\'s provider (name, traits, image — a new image is copied to Crossly\'s CDN). Once per token per 10 minutes.
   */
  async createWeb3TokenRefresh(requestParameters: CreateWeb3TokenRefreshRequest, initOverrides?: RequestInit): Promise<CreateWeb3TokenRefreshResponse> {
    const response = await this.createWeb3TokenRefreshRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Apply a Seaport transaction\'s fills and cancels to the Crossly book (read from the receipt).
   */
  async createWeb3TransactionRaw(requestParameters: CreateWeb3TransactionOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3TransactionResponse>> {
    if (requestParameters.createWeb3TransactionRequest === null || requestParameters.createWeb3TransactionRequest === undefined) {
      throw new runtime.RequiredError('createWeb3TransactionRequest','Required parameter requestParameters.createWeb3TransactionRequest was null or undefined when calling createWeb3Transaction.');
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
      path: `/v1/web3/transactions`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3TransactionRequestToJSON(requestParameters.createWeb3TransactionRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3TransactionResponseFromJSON(jsonValue));
  }

  /**
   * Apply a Seaport transaction\'s fills and cancels to the Crossly book (read from the receipt).
   */
  async createWeb3Transaction(requestParameters: CreateWeb3TransactionOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3TransactionResponse> {
    const response = await this.createWeb3TransactionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Start linking a wallet: returns the message the wallet must sign.
   */
  async createWeb3WalletChallengeRaw(requestParameters: CreateWeb3WalletChallengeOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletChallengeResponse>> {
    if (requestParameters.createWeb3WalletChallengeRequest === null || requestParameters.createWeb3WalletChallengeRequest === undefined) {
      throw new runtime.RequiredError('createWeb3WalletChallengeRequest','Required parameter requestParameters.createWeb3WalletChallengeRequest was null or undefined when calling createWeb3WalletChallenge.');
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
      path: `/v1/web3/wallets/challenge`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3WalletChallengeRequestToJSON(requestParameters.createWeb3WalletChallengeRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletChallengeResponseFromJSON(jsonValue));
  }

  /**
   * Start linking a wallet: returns the message the wallet must sign.
   */
  async createWeb3WalletChallenge(requestParameters: CreateWeb3WalletChallengeOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletChallengeResponse> {
    const response = await this.createWeb3WalletChallengeRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Add picked NFTs (`tokens`: chain, contract, tokenId; up to 200) from a linked wallet to inventory. Tokens the wallet does not hold are counted in `notInWallet`, never added.
   */
  async createWeb3WalletImportRaw(requestParameters: CreateWeb3WalletImportRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletImportResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3WalletImport.');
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
      path: `/v1/web3/wallets/{id}/import`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletImportResponseFromJSON(jsonValue));
  }

  /**
   * Add picked NFTs (`tokens`: chain, contract, tokenId; up to 200) from a linked wallet to inventory. Tokens the wallet does not hold are counted in `notInWallet`, never added.
   */
  async createWeb3WalletImport(requestParameters: CreateWeb3WalletImportRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletImportResponse> {
    const response = await this.createWeb3WalletImportRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Import a linked wallet\'s NFTs into inventory; archives ones that have left the wallet.
   */
  async createWeb3WalletSyncRaw(requestParameters: CreateWeb3WalletSyncRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletSyncResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createWeb3WalletSync.');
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
      path: `/v1/web3/wallets/{id}/sync`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletSyncResponseFromJSON(jsonValue));
  }

  /**
   * Import a linked wallet\'s NFTs into inventory; archives ones that have left the wallet.
   */
  async createWeb3WalletSync(requestParameters: CreateWeb3WalletSyncRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletSyncResponse> {
    const response = await this.createWeb3WalletSyncRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Finish linking a wallet with its signature over the challenge message.
   */
  async createWeb3WalletVerifyRaw(requestParameters: CreateWeb3WalletVerifyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3WalletVerifyResponse>> {
    if (requestParameters.createWeb3WalletVerifyRequest === null || requestParameters.createWeb3WalletVerifyRequest === undefined) {
      throw new runtime.RequiredError('createWeb3WalletVerifyRequest','Required parameter requestParameters.createWeb3WalletVerifyRequest was null or undefined when calling createWeb3WalletVerify.');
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
      path: `/v1/web3/wallets/verify`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateWeb3WalletVerifyRequestToJSON(requestParameters.createWeb3WalletVerifyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3WalletVerifyResponseFromJSON(jsonValue));
  }

  /**
   * Finish linking a wallet with its signature over the challenge message.
   */
  async createWeb3WalletVerify(requestParameters: CreateWeb3WalletVerifyOperationRequest, initOverrides?: RequestInit): Promise<CreateWeb3WalletVerifyResponse> {
    const response = await this.createWeb3WalletVerifyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a price alert.
   */
  async deleteWeb3AlertRaw(requestParameters: DeleteWeb3AlertRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3Alert.');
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
      path: `/v1/web3/alerts/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a price alert.
   */
  async deleteWeb3Alert(requestParameters: DeleteWeb3AlertRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWeb3AlertRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders/:id. Remove a Collection holders deal. Returns `{ ok }`.
   */
  async deleteWeb3HolderPerkRaw(requestParameters: DeleteWeb3HolderPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3HolderPerk.');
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
      path: `/v1/web3/holder-perks/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders/:id. Remove a Collection holders deal. Returns `{ ok }`.
   */
  async deleteWeb3HolderPerk(requestParameters: DeleteWeb3HolderPerkRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWeb3HolderPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Delete a launch draft that never went live. Returns `{ ok }`.
   */
  async deleteWeb3LaunchRaw(requestParameters: DeleteWeb3LaunchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3Launch.');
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
      path: `/v1/web3/launches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Delete a launch draft that never went live. Returns `{ ok }`.
   */
  async deleteWeb3Launch(requestParameters: DeleteWeb3LaunchRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWeb3LaunchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Stop following the creator of a launch. Returns `{ following }`.
   */
  async deleteWeb3LaunchFollowCreatorRaw(requestParameters: DeleteWeb3LaunchFollowCreatorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateWeb3LaunchFollowCreatorResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3LaunchFollowCreator.');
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
      path: `/v1/web3/launches/{id}/follow-creator`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateWeb3LaunchFollowCreatorResponseFromJSON(jsonValue));
  }

  /**
   * Stop following the creator of a launch. Returns `{ following }`.
   */
  async deleteWeb3LaunchFollowCreator(requestParameters: DeleteWeb3LaunchFollowCreatorRequest, initOverrides?: RequestInit): Promise<CreateWeb3LaunchFollowCreatorResponse> {
    const response = await this.deleteWeb3LaunchFollowCreatorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove every collection perk of a launch. Returns `{ ok }`.
   */
  async deleteWeb3LaunchPerkRaw(requestParameters: DeleteWeb3LaunchPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3LaunchPerk.');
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
      path: `/v1/web3/launches/{id}/perks`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Remove every collection perk of a launch. Returns `{ ok }`.
   */
  async deleteWeb3LaunchPerk(requestParameters: DeleteWeb3LaunchPerkRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWeb3LaunchPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Remove your own key for a marketplace; Crossly\'s key is used again.
   */
  async deleteWeb3MarketplaceKeyRaw(requestParameters: DeleteWeb3MarketplaceKeyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.marketplace === null || requestParameters.marketplace === undefined) {
      throw new runtime.RequiredError('marketplace','Required parameter requestParameters.marketplace was null or undefined when calling deleteWeb3MarketplaceKey.');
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
      path: `/v1/web3/marketplace-keys/{marketplace}`.replace(`{${"marketplace"}}`, encodeURIComponent(String(requestParameters.marketplace))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Remove your own key for a marketplace; Crossly\'s key is used again.
   */
  async deleteWeb3MarketplaceKey(requestParameters: DeleteWeb3MarketplaceKeyRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteWeb3MarketplaceKeyRaw(requestParameters, initOverrides);
  }

  /**
   * Stop the store selling from a wallet (the wallet and its other stores are unaffected).
   */
  async deleteWeb3StoreWalletRaw(requestParameters: DeleteWeb3StoreWalletRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<void>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling deleteWeb3StoreWallet.');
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
      path: `/v1/web3/store-wallets/{walletId}`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.VoidApiResponse(response);
  }

  /**
   * Stop the store selling from a wallet (the wallet and its other stores are unaffected).
   */
  async deleteWeb3StoreWallet(requestParameters: DeleteWeb3StoreWalletRequest, initOverrides?: RequestInit): Promise<void> {
    await this.deleteWeb3StoreWalletRaw(requestParameters, initOverrides);
  }

  /**
   * Unlink a wallet. Its NFTs stay in inventory but stop syncing.
   */
  async deleteWeb3WalletRaw(requestParameters: DeleteWeb3WalletRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<OkResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteWeb3Wallet.');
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
      path: `/v1/web3/wallets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => OkResponseFromJSON(jsonValue));
  }

  /**
   * Unlink a wallet. Its NFTs stay in inventory but stop syncing.
   */
  async deleteWeb3Wallet(requestParameters: DeleteWeb3WalletRequest, initOverrides?: RequestInit): Promise<OkResponse> {
    const response = await this.deleteWeb3WalletRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A token\'s live (or latest) auction: reserve, end, top bid, bid count and the minimum next bid.
   */
  async getWeb3AuctionRaw(requestParameters: GetWeb3AuctionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3AuctionResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Auction.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3Auction.');
    }

    if (requestParameters.tokenId === null || requestParameters.tokenId === undefined) {
      throw new runtime.RequiredError('tokenId','Required parameter requestParameters.tokenId was null or undefined when calling getWeb3Auction.');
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
      path: `/v1/web3/auctions/{chain}/{contract}/{tokenId}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))).replace(`{${"tokenId"}}`, encodeURIComponent(String(requestParameters.tokenId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3AuctionResponseFromJSON(jsonValue));
  }

  /**
   * A token\'s live (or latest) auction: reserve, end, top bid, bid count and the minimum next bid.
   */
  async getWeb3Auction(requestParameters: GetWeb3AuctionRequest, initOverrides?: RequestInit): Promise<GetWeb3AuctionResponse> {
    const response = await this.getWeb3AuctionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `credit`: EARNED (withdrawable once matured; `withdrawableBaseUnits` is earned minus anything staked) and GRANTED (in-platform spend only, never withdrawable). `connected`: headroom on your connected-wallet delegation, a ceiling on what Crossly may pull, never a balance. `wallets`: each linked wallet with its own on-chain CBX (`status` read / not_solana / not_live / unavailable). `totals.allBaseUnits` is credit + wallets and never adds the delegation headroom. Amounts are base-unit strings (`decimals`).
   * Every CBX you have, in one read, with the three balances kept apart.
   */
  async getWeb3BalanceRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3BalanceResponse>> {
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
      path: `/v1/web3/balances`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3BalanceResponseFromJSON(jsonValue));
  }

  /**
   * `credit`: EARNED (withdrawable once matured; `withdrawableBaseUnits` is earned minus anything staked) and GRANTED (in-platform spend only, never withdrawable). `connected`: headroom on your connected-wallet delegation, a ceiling on what Crossly may pull, never a balance. `wallets`: each linked wallet with its own on-chain CBX (`status` read / not_solana / not_live / unavailable). `totals.allBaseUnits` is credit + wallets and never adds the delegation headroom. Amounts are base-unit strings (`decimals`).
   * Every CBX you have, in one read, with the three balances kept apart.
   */
  async getWeb3Balance(initOverrides?: RequestInit): Promise<GetWeb3BalanceResponse> {
    const response = await this.getWeb3BalanceRaw(initOverrides);
    return await response.value();
  }

  /**
   * The Web3 directory\'s categories and chains, with how many collections each holds.
   */
  async getWeb3BrowseRaw(requestParameters: GetWeb3BrowseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3BrowseResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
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
      path: `/v1/web3/browse`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3BrowseResponseFromJSON(jsonValue));
  }

  /**
   * The Web3 directory\'s categories and chains, with how many collections each holds.
   */
  async getWeb3Browse(requestParameters: GetWeb3BrowseRequest = {}, initOverrides?: RequestInit): Promise<GetWeb3BrowseResponse> {
    const response = await this.getWeb3BrowseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A collection: metadata and Crossly stats (floor, listed, volume, best collection offer).
   */
  async getWeb3CollectionRaw(requestParameters: GetWeb3CollectionRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Collection.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3Collection.');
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
      path: `/v1/web3/collections/{chain}/{contract}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionResponseFromJSON(jsonValue));
  }

  /**
   * A collection: metadata and Crossly stats (floor, listed, volume, best collection offer).
   */
  async getWeb3Collection(requestParameters: GetWeb3CollectionRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionResponse> {
    const response = await this.getWeb3CollectionRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A collection\'s Crossly order book by price level — asks cheapest first, bids dearest first, with running totals — and the floor of every trait value.
   */
  async getWeb3CollectionDepthRaw(requestParameters: GetWeb3CollectionDepthRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionDepthResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CollectionDepth.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CollectionDepth.');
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
      path: `/v1/web3/collections/{chain}/{contract}/depth`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionDepthResponseFromJSON(jsonValue));
  }

  /**
   * A collection\'s Crossly order book by price level — asks cheapest first, bids dearest first, with running totals — and the floor of every trait value.
   */
  async getWeb3CollectionDepth(requestParameters: GetWeb3CollectionDepthRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionDepthResponse> {
    const response = await this.getWeb3CollectionDepthRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * On-chain insights for a collection: holders, trait counts across the whole collection, recent transfers and a 30-day activity series.
   */
  async getWeb3CollectionInsightRaw(requestParameters: GetWeb3CollectionInsightRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionInsightResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CollectionInsight.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CollectionInsight.');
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
      path: `/v1/web3/collections/{chain}/{contract}/insights`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionInsightResponseFromJSON(jsonValue));
  }

  /**
   * On-chain insights for a collection: holders, trait counts across the whole collection, recent transfers and a 30-day activity series.
   */
  async getWeb3CollectionInsight(requestParameters: GetWeb3CollectionInsightRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionInsightResponse> {
    const response = await this.getWeb3CollectionInsightRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A collection\'s NFTs: filter by traits (repeat trait=Type:Value; OR within a type, AND across), search by name or token id, sort by id, rarity or Crossly price. Whole-collection once indexed.
   */
  async getWeb3CollectionItemRaw(requestParameters: GetWeb3CollectionItemRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionItemResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CollectionItem.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CollectionItem.');
    }

    const queryParameters: any = {};

    if (requestParameters.offset !== undefined) {
      queryParameters['offset'] = requestParameters.offset;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.trait !== undefined) {
      queryParameters['trait'] = requestParameters.trait;
    }

    if (requestParameters.listed !== undefined) {
      queryParameters['listed'] = requestParameters.listed;
    }

    if (requestParameters.pageKey !== undefined) {
      queryParameters['pageKey'] = requestParameters.pageKey;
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
      path: `/v1/web3/collections/{chain}/{contract}/items`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionItemResponseFromJSON(jsonValue));
  }

  /**
   * A collection\'s NFTs: filter by traits (repeat trait=Type:Value; OR within a type, AND across), search by name or token id, sort by id, rarity or Crossly price. Whole-collection once indexed.
   */
  async getWeb3CollectionItem(requestParameters: GetWeb3CollectionItemRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionItemResponse> {
    const response = await this.getWeb3CollectionItemRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every trait type and value in a collection, with how many tokens have each.
   */
  async getWeb3CollectionTraitRaw(requestParameters: GetWeb3CollectionTraitRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionTraitResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CollectionTrait.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CollectionTrait.');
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
      path: `/v1/web3/collections/{chain}/{contract}/traits`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionTraitResponseFromJSON(jsonValue));
  }

  /**
   * Every trait type and value in a collection, with how many tokens have each.
   */
  async getWeb3CollectionTrait(requestParameters: GetWeb3CollectionTraitRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionTraitResponse> {
    const response = await this.getWeb3CollectionTraitRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Token ids in a collection with one trait — what a trait offer commits to.
   */
  async getWeb3CollectionTraitTokenRaw(requestParameters: GetWeb3CollectionTraitTokenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectionTraitTokenResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CollectionTraitToken.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CollectionTraitToken.');
    }

    if (requestParameters.type === null || requestParameters.type === undefined) {
      throw new runtime.RequiredError('type','Required parameter requestParameters.type was null or undefined when calling getWeb3CollectionTraitToken.');
    }

    if (requestParameters.value === null || requestParameters.value === undefined) {
      throw new runtime.RequiredError('value','Required parameter requestParameters.value was null or undefined when calling getWeb3CollectionTraitToken.');
    }

    const queryParameters: any = {};

    if (requestParameters.type !== undefined) {
      queryParameters['type'] = requestParameters.type;
    }

    if (requestParameters.value !== undefined) {
      queryParameters['value'] = requestParameters.value;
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
      path: `/v1/web3/collections/{chain}/{contract}/trait-tokens`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectionTraitTokenResponseFromJSON(jsonValue));
  }

  /**
   * Token ids in a collection with one trait — what a trait offer commits to.
   */
  async getWeb3CollectionTraitToken(requestParameters: GetWeb3CollectionTraitTokenRequest, initOverrides?: RequestInit): Promise<GetWeb3CollectionTraitTokenResponse> {
    const response = await this.getWeb3CollectionTraitTokenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your collector perks: how many different NFTs you bought through Crossly, your Collector pin tier, relist rewards paid, and each NFT you still hold with the Bought on Crossly mark.
   */
  async getWeb3CollectorRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CollectorResponse>> {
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
      path: `/v1/web3/collector`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CollectorResponseFromJSON(jsonValue));
  }

  /**
   * Your collector perks: how many different NFTs you bought through Crossly, your Collector pin tier, relist rewards paid, and each NFT you still hold with the Bought on Crossly mark.
   */
  async getWeb3Collector(initOverrides?: RequestInit): Promise<GetWeb3CollectorResponse> {
    const response = await this.getWeb3CollectorRaw(initOverrides);
    return await response.value();
  }

  /**
   * A collection’s creator dashboard: sales by marketplace and day, estimated royalties, holders, and for a launch the mint revenue and what is waiting to be withdrawn (wei of the chain’s native currency).
   */
  async getWeb3CreatorRaw(requestParameters: GetWeb3CreatorRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CreatorResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Creator.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3Creator.');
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
      path: `/v1/web3/creator/{chain}/{contract}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CreatorResponseFromJSON(jsonValue));
  }

  /**
   * A collection’s creator dashboard: sales by marketplace and day, estimated royalties, holders, and for a launch the mint revenue and what is waiting to be withdrawn (wei of the chain’s native currency).
   */
  async getWeb3Creator(requestParameters: GetWeb3CreatorRequest, initOverrides?: RequestInit): Promise<GetWeb3CreatorResponse> {
    const response = await this.getWeb3CreatorRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Each marketplace\'s terms for listing a token: Crossly fee, OpenSea required fees and zone, Tensor availability.
   */
  async getWeb3CrosslistQuoteRaw(requestParameters: GetWeb3CrosslistQuoteRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3CrosslistQuoteResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3CrosslistQuote.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3CrosslistQuote.');
    }

    if (requestParameters.tokenId === null || requestParameters.tokenId === undefined) {
      throw new runtime.RequiredError('tokenId','Required parameter requestParameters.tokenId was null or undefined when calling getWeb3CrosslistQuote.');
    }

    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.contract !== undefined) {
      queryParameters['contract'] = requestParameters.contract;
    }

    if (requestParameters.tokenId !== undefined) {
      queryParameters['tokenId'] = requestParameters.tokenId;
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
      path: `/v1/web3/crosslist/quote`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3CrosslistQuoteResponseFromJSON(jsonValue));
  }

  /**
   * Each marketplace\'s terms for listing a token: Crossly fee, OpenSea required fees and zone, Tensor availability.
   */
  async getWeb3CrosslistQuote(requestParameters: GetWeb3CrosslistQuoteRequest, initOverrides?: RequestInit): Promise<GetWeb3CrosslistQuoteResponse> {
    const response = await this.getWeb3CrosslistQuoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The NFT home\'s featured collections: chosen by Crossly, else the hottest.
   */
  async getWeb3FeaturedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3FeaturedResponse>> {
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
      path: `/v1/web3/featured`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3FeaturedResponseFromJSON(jsonValue));
  }

  /**
   * The NFT home\'s featured collections: chosen by Crossly, else the hottest.
   */
  async getWeb3Featured(initOverrides?: RequestInit): Promise<GetWeb3FeaturedResponse> {
    const response = await this.getWeb3FeaturedRaw(initOverrides);
    return await response.value();
  }

  /**
   * The NFT behind an inventory item: its token, wallet, and open listings on every marketplace (null if it is not an NFT).
   */
  async getWeb3InventoryRaw(requestParameters: GetWeb3InventoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3InventoryResponse>> {
    if (requestParameters.itemId === null || requestParameters.itemId === undefined) {
      throw new runtime.RequiredError('itemId','Required parameter requestParameters.itemId was null or undefined when calling getWeb3Inventory.');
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
      path: `/v1/web3/inventory/{itemId}`.replace(`{${"itemId"}}`, encodeURIComponent(String(requestParameters.itemId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3InventoryResponseFromJSON(jsonValue));
  }

  /**
   * The NFT behind an inventory item: its token, wallet, and open listings on every marketplace (null if it is not an NFT).
   */
  async getWeb3Inventory(requestParameters: GetWeb3InventoryRequest, initOverrides?: RequestInit): Promise<GetWeb3InventoryResponse> {
    const response = await this.getWeb3InventoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The setAllowlistRoot transaction for the allowlist Crossly holds (EVM, live): `{ chain, from, to, data }`.
   */
  async getWeb3LaunchAllowlistRootTxRaw(requestParameters: GetWeb3LaunchAllowlistRootTxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3LaunchAllowlistRootTxResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWeb3LaunchAllowlistRootTx.');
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
      path: `/v1/web3/launches/{id}/allowlist/root-tx`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3LaunchAllowlistRootTxResponseFromJSON(jsonValue));
  }

  /**
   * The setAllowlistRoot transaction for the allowlist Crossly holds (EVM, live): `{ chain, from, to, data }`.
   */
  async getWeb3LaunchAllowlistRootTx(requestParameters: GetWeb3LaunchAllowlistRootTxRequest, initOverrides?: RequestInit): Promise<GetWeb3LaunchAllowlistRootTxResponse> {
    const response = await this.getWeb3LaunchAllowlistRootTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The contract-creation transaction for the draft: send it from the owner wallet, then confirm it. Returns `{ chain, from, data }`.
   */
  async getWeb3LaunchDeployTxRaw(requestParameters: GetWeb3LaunchDeployTxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3LaunchDeployTxResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWeb3LaunchDeployTx.');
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
      path: `/v1/web3/launches/{id}/deploy-tx`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3LaunchDeployTxResponseFromJSON(jsonValue));
  }

  /**
   * The contract-creation transaction for the draft: send it from the owner wallet, then confirm it. Returns `{ chain, from, data }`.
   */
  async getWeb3LaunchDeployTx(requestParameters: GetWeb3LaunchDeployTxRequest, initOverrides?: RequestInit): Promise<GetWeb3LaunchDeployTxResponse> {
    const response = await this.getWeb3LaunchDeployTxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A launch’s phase timeline, mint progress, proceeds (gross, Crossly’s cut, yours; airdrops excluded), allowlist and art counts, and recent mints.
   */
  async getWeb3LaunchStatRaw(requestParameters: GetWeb3LaunchStatRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3LaunchStatResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWeb3LaunchStat.');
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
      path: `/v1/web3/launches/{id}/stats`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3LaunchStatResponseFromJSON(jsonValue));
  }

  /**
   * A launch’s phase timeline, mint progress, proceeds (gross, Crossly’s cut, yours; airdrops excluded), allowlist and art counts, and recent mints.
   */
  async getWeb3LaunchStat(requestParameters: GetWeb3LaunchStatRequest, initOverrides?: RequestInit): Promise<GetWeb3LaunchStatResponse> {
    const response = await this.getWeb3LaunchStatRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A launch’s creator tools: allowlist size and root (and whether the contract has it yet), uploaded art and reveal, supply minted.
   */
  async getWeb3LaunchToolRaw(requestParameters: GetWeb3LaunchToolRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3LaunchToolResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWeb3LaunchTool.');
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
      path: `/v1/web3/launches/{id}/tools`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3LaunchToolResponseFromJSON(jsonValue));
  }

  /**
   * A launch’s creator tools: allowlist size and root (and whether the contract has it yet), uploaded art and reveal, supply minted.
   */
  async getWeb3LaunchTool(requestParameters: GetWeb3LaunchToolRequest, initOverrides?: RequestInit): Promise<GetWeb3LaunchToolResponse> {
    const response = await this.getWeb3LaunchToolRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The signed order a taker passes to Seaport, after re-checking it can still fill.
   */
  async getWeb3OrderFulfillmentRaw(requestParameters: GetWeb3OrderFulfillmentRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3OrderFulfillmentResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3OrderFulfillment.');
    }

    if (requestParameters.hash === null || requestParameters.hash === undefined) {
      throw new runtime.RequiredError('hash','Required parameter requestParameters.hash was null or undefined when calling getWeb3OrderFulfillment.');
    }

    const queryParameters: any = {};

    if (requestParameters.tokenId !== undefined) {
      queryParameters['tokenId'] = requestParameters.tokenId;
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
      path: `/v1/web3/orders/{chain}/{hash}/fulfillment`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"hash"}}`, encodeURIComponent(String(requestParameters.hash))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3OrderFulfillmentResponseFromJSON(jsonValue));
  }

  /**
   * The signed order a taker passes to Seaport, after re-checking it can still fill.
   */
  async getWeb3OrderFulfillment(requestParameters: GetWeb3OrderFulfillmentRequest, initOverrides?: RequestInit): Promise<GetWeb3OrderFulfillmentResponse> {
    const response = await this.getWeb3OrderFulfillmentRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A token\'s phygital: the physical item it can be redeemed for, and whether it has been.
   */
  async getWeb3PhygitalRaw(requestParameters: GetWeb3PhygitalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3PhygitalResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Phygital.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3Phygital.');
    }

    if (requestParameters.tokenId === null || requestParameters.tokenId === undefined) {
      throw new runtime.RequiredError('tokenId','Required parameter requestParameters.tokenId was null or undefined when calling getWeb3Phygital.');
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
      path: `/v1/web3/phygitals/{chain}/{contract}/{tokenId}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))).replace(`{${"tokenId"}}`, encodeURIComponent(String(requestParameters.tokenId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3PhygitalResponseFromJSON(jsonValue));
  }

  /**
   * A token\'s phygital: the physical item it can be redeemed for, and whether it has been.
   */
  async getWeb3Phygital(requestParameters: GetWeb3PhygitalRequest, initOverrides?: RequestInit): Promise<GetWeb3PhygitalResponse> {
    const response = await this.getWeb3PhygitalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Phygitals you linked (with each redemption and its shipping address) and ones you redeemed.
   */
  async getWeb3Phygital2Raw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3Phygital2Response>> {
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
      path: `/v1/web3/phygitals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3Phygital2ResponseFromJSON(jsonValue));
  }

  /**
   * Phygitals you linked (with each redemption and its shipping address) and ones you redeemed.
   */
  async getWeb3Phygital2(initOverrides?: RequestInit): Promise<GetWeb3Phygital2Response> {
    const response = await this.getWeb3Phygital2Raw(initOverrides);
    return await response.value();
  }

  /**
   * Your NFTs with value (Crossly floor, else recent sales) and cost (what a linked wallet paid), realised sales, and USD totals at each day’s coin price.
   */
  async getWeb3PortfolioRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3PortfolioResponse>> {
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
      path: `/v1/web3/portfolio`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3PortfolioResponseFromJSON(jsonValue));
  }

  /**
   * Your NFTs with value (Crossly floor, else recent sales) and cost (what a linked wallet paid), realised sales, and USD totals at each day’s coin price.
   */
  async getWeb3Portfolio(initOverrides?: RequestInit): Promise<GetWeb3PortfolioResponse> {
    const response = await this.getWeb3PortfolioRaw(initOverrides);
    return await response.value();
  }

  /**
   * One calendar year of NFT disposals from your linked wallets as CSV text: acquired, sold, proceeds, cost basis, gain (coin and USD).
   */
  async getWeb3PortfolioTaxRaw(requestParameters: GetWeb3PortfolioTaxRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3PortfolioTaxResponse>> {
    if (requestParameters.year === null || requestParameters.year === undefined) {
      throw new runtime.RequiredError('year','Required parameter requestParameters.year was null or undefined when calling getWeb3PortfolioTax.');
    }

    const queryParameters: any = {};

    if (requestParameters.year !== undefined) {
      queryParameters['year'] = requestParameters.year;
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
      path: `/v1/web3/portfolio/tax`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3PortfolioTaxResponseFromJSON(jsonValue));
  }

  /**
   * One calendar year of NFT disposals from your linked wallets as CSV text: acquired, sold, proceeds, cost basis, gain (coin and USD).
   */
  async getWeb3PortfolioTax(requestParameters: GetWeb3PortfolioTaxRequest, initOverrides?: RequestInit): Promise<GetWeb3PortfolioTaxResponse> {
    const response = await this.getWeb3PortfolioTaxRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A wallet\'s public profile: NFTs held, open Crossly listings, and activity.
   */
  async getWeb3ProfileRaw(requestParameters: GetWeb3ProfileRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3ProfileResponse>> {
    if (requestParameters.address === null || requestParameters.address === undefined) {
      throw new runtime.RequiredError('address','Required parameter requestParameters.address was null or undefined when calling getWeb3Profile.');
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
      path: `/v1/web3/profiles/{address}`.replace(`{${"address"}}`, encodeURIComponent(String(requestParameters.address))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3ProfileResponseFromJSON(jsonValue));
  }

  /**
   * A wallet\'s public profile: NFTs held, open Crossly listings, and activity.
   */
  async getWeb3Profile(requestParameters: GetWeb3ProfileRequest, initOverrides?: RequestInit): Promise<GetWeb3ProfileResponse> {
    const response = await this.getWeb3ProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A collection\'s chain and contract from its readable URL slug (e.g. eth / boredapeyachtclub).
   */
  async getWeb3ResolveRaw(requestParameters: GetWeb3ResolveRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3ResolveResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Resolve.');
    }

    if (requestParameters.slug === null || requestParameters.slug === undefined) {
      throw new runtime.RequiredError('slug','Required parameter requestParameters.slug was null or undefined when calling getWeb3Resolve.');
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
      path: `/v1/web3/resolve/{chain}/{slug}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"slug"}}`, encodeURIComponent(String(requestParameters.slug))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3ResolveResponseFromJSON(jsonValue));
  }

  /**
   * A collection\'s chain and contract from its readable URL slug (e.g. eth / boredapeyachtclub).
   */
  async getWeb3Resolve(requestParameters: GetWeb3ResolveRequest, initOverrides?: RequestInit): Promise<GetWeb3ResolveResponse> {
    const response = await this.getWeb3ResolveRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A Solana collection’s Tensor bids (collection-wide and by trait), best first; price in lamports. Needs your Tensor key.
   */
  async getWeb3SolanaCollectionTensorBidRaw(requestParameters: GetWeb3SolanaCollectionTensorBidRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3SolanaCollectionTensorBidResponse>> {
    if (requestParameters.collection === null || requestParameters.collection === undefined) {
      throw new runtime.RequiredError('collection','Required parameter requestParameters.collection was null or undefined when calling getWeb3SolanaCollectionTensorBid.');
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
      path: `/v1/web3/solana/collections/{collection}/tensor-bids`.replace(`{${"collection"}}`, encodeURIComponent(String(requestParameters.collection))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3SolanaCollectionTensorBidResponseFromJSON(jsonValue));
  }

  /**
   * A Solana collection’s Tensor bids (collection-wide and by trait), best first; price in lamports. Needs your Tensor key.
   */
  async getWeb3SolanaCollectionTensorBid(requestParameters: GetWeb3SolanaCollectionTensorBidRequest, initOverrides?: RequestInit): Promise<GetWeb3SolanaCollectionTensorBidResponse> {
    const response = await this.getWeb3SolanaCollectionTensorBidRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * A stake locks EARNED CBX; it moves nothing and pays no yield. Each tier buys a withdrawal-fee discount and an earn-rate boost on future purchases, and has a cooldown before an unstake releases.
   * Your CBX stake: what is locked, its tier, the tier ladder and your past positions.
   */
  async getWeb3StakingRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3StakingResponse>> {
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
      path: `/v1/web3/staking`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3StakingResponseFromJSON(jsonValue));
  }

  /**
   * A stake locks EARNED CBX; it moves nothing and pays no yield. Each tier buys a withdrawal-fee discount and an earn-rate boost on future purchases, and has a cooldown before an unstake releases.
   * Your CBX stake: what is locked, its tier, the tier ladder and your past positions.
   */
  async getWeb3Staking(initOverrides?: RequestInit): Promise<GetWeb3StakingResponse> {
    const response = await this.getWeb3StakingRaw(initOverrides);
    return await response.value();
  }

  /**
   * What a store wallet holds (chain + contract + token id), each marked in-inventory or not.
   */
  async getWeb3StoreWalletHoldingRaw(requestParameters: GetWeb3StoreWalletHoldingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3WalletHoldingResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling getWeb3StoreWalletHolding.');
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
      path: `/v1/web3/store-wallets/{walletId}/holdings`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3WalletHoldingResponseFromJSON(jsonValue));
  }

  /**
   * What a store wallet holds (chain + contract + token id), each marked in-inventory or not.
   */
  async getWeb3StoreWalletHolding(requestParameters: GetWeb3StoreWalletHoldingRequest, initOverrides?: RequestInit): Promise<GetWeb3WalletHoldingResponse> {
    const response = await this.getWeb3StoreWalletHoldingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The store\'s Crossly NFTs: plots (deeds and leases), streets its owner founded and vault receipt tokens in its wallets, with the wallets a plot purchase and a receipt export use.
   */
  async getWeb3StoreWalletNftRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3StoreWalletNftResponse>> {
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
      path: `/v1/web3/store-wallets/nfts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3StoreWalletNftResponseFromJSON(jsonValue));
  }

  /**
   * The store\'s Crossly NFTs: plots (deeds and leases), streets its owner founded and vault receipt tokens in its wallets, with the wallets a plot purchase and a receipt export use.
   */
  async getWeb3StoreWalletNft(initOverrides?: RequestInit): Promise<GetWeb3StoreWalletNftResponse> {
    const response = await this.getWeb3StoreWalletNftRaw(initOverrides);
    return await response.value();
  }

  /**
   * One NFT: metadata, traits, owner, open listings and offers, activity.
   */
  async getWeb3TokenRaw(requestParameters: GetWeb3TokenRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3TokenResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling getWeb3Token.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling getWeb3Token.');
    }

    if (requestParameters.tokenId === null || requestParameters.tokenId === undefined) {
      throw new runtime.RequiredError('tokenId','Required parameter requestParameters.tokenId was null or undefined when calling getWeb3Token.');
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
      path: `/v1/web3/tokens/{chain}/{contract}/{tokenId}`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))).replace(`{${"tokenId"}}`, encodeURIComponent(String(requestParameters.tokenId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3TokenResponseFromJSON(jsonValue));
  }

  /**
   * One NFT: metadata, traits, owner, open listings and offers, activity.
   */
  async getWeb3Token(requestParameters: GetWeb3TokenRequest, initOverrides?: RequestInit): Promise<GetWeb3TokenResponse> {
    const response = await this.getWeb3TokenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * What a linked wallet holds right now, each NFT marked `inInventory` or not. Reads the chain; writes nothing.
   */
  async getWeb3WalletHoldingRaw(requestParameters: GetWeb3WalletHoldingRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetWeb3WalletHoldingResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getWeb3WalletHolding.');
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
      path: `/v1/web3/wallets/{id}/holdings`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetWeb3WalletHoldingResponseFromJSON(jsonValue));
  }

  /**
   * What a linked wallet holds right now, each NFT marked `inInventory` or not. Reads the chain; writes nothing.
   */
  async getWeb3WalletHolding(requestParameters: GetWeb3WalletHoldingRequest, initOverrides?: RequestInit): Promise<GetWeb3WalletHoldingResponse> {
    const response = await this.getWeb3WalletHoldingRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Listings, offers, sales and cancels in the Crossly book, newest first.
   */
  async listWeb3ActivityRaw(requestParameters: ListWeb3ActivityRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3ActivityResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.contract !== undefined) {
      queryParameters['contract'] = requestParameters.contract;
    }

    if (requestParameters.tokenId !== undefined) {
      queryParameters['tokenId'] = requestParameters.tokenId;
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
      path: `/v1/web3/activity`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3ActivityResponseFromJSON(jsonValue));
  }

  /**
   * Listings, offers, sales and cancels in the Crossly book, newest first.
   */
  async listWeb3Activity(requestParameters: ListWeb3ActivityRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3ActivityResponse> {
    const response = await this.listWeb3ActivityRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your NFT price alerts, with the cheapest open Crossly listing each one covers now.
   */
  async listWeb3AlertsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3AlertsResponse>> {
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
      path: `/v1/web3/alerts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3AlertsResponseFromJSON(jsonValue));
  }

  /**
   * Your NFT price alerts, with the cheapest open Crossly listing each one covers now.
   */
  async listWeb3Alerts(initOverrides?: RequestInit): Promise<ListWeb3AlertsResponse> {
    const response = await this.listWeb3AlertsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your collections the OpenSea conduit is approved to move, per linked wallet.
   */
  async listWeb3ApprovalsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3ApprovalsResponse>> {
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
      path: `/v1/web3/approvals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3ApprovalsResponseFromJSON(jsonValue));
  }

  /**
   * Your collections the OpenSea conduit is approved to move, per linked wallet.
   */
  async listWeb3Approvals(initOverrides?: RequestInit): Promise<ListWeb3ApprovalsResponse> {
    const response = await this.listWeb3ApprovalsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Live English auctions on the Crossly book, ending soonest first, each with its top bid and the least the next bid can be.
   */
  async listWeb3AuctionsRaw(requestParameters: ListWeb3AuctionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3AuctionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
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
      path: `/v1/web3/auctions`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3AuctionsResponseFromJSON(jsonValue));
  }

  /**
   * Live English auctions on the Crossly book, ending soonest first, each with its top bid and the least the next bid can be.
   */
  async listWeb3Auctions(requestParameters: ListWeb3AuctionsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3AuctionsResponse> {
    const response = await this.listWeb3AuctionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Browse NFT collections by chain, category and name; sort hot (Crossly sales, listings, favourites), new, volume, floor or name.
   */
  async listWeb3BrowseCollectionsRaw(requestParameters: ListWeb3BrowseCollectionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3BrowseCollectionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
    }

    if (requestParameters.q !== undefined) {
      queryParameters['q'] = requestParameters.q;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
    }

    if (requestParameters.listed !== undefined) {
      queryParameters['listed'] = requestParameters.listed;
    }

    if (requestParameters.verified !== undefined) {
      queryParameters['verified'] = requestParameters.verified;
    }

    if (requestParameters.floorMin !== undefined) {
      queryParameters['floorMin'] = requestParameters.floorMin;
    }

    if (requestParameters.floorMax !== undefined) {
      queryParameters['floorMax'] = requestParameters.floorMax;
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
      path: `/v1/web3/browse/collections`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3BrowseCollectionsResponseFromJSON(jsonValue));
  }

  /**
   * Browse NFT collections by chain, category and name; sort hot (Crossly sales, listings, favourites), new, volume, floor or name.
   */
  async listWeb3BrowseCollections(requestParameters: ListWeb3BrowseCollectionsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3BrowseCollectionsResponse> {
    const response = await this.listWeb3BrowseCollectionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Hot NFTs: what is for sale on Crossly first, then tokens from the hottest collections.
   */
  async listWeb3BrowseTokensRaw(requestParameters: ListWeb3BrowseTokensRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3BrowseTokensResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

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
      path: `/v1/web3/browse/tokens`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3BrowseTokensResponseFromJSON(jsonValue));
  }

  /**
   * Hot NFTs: what is for sale on Crossly first, then tokens from the hottest collections.
   */
  async listWeb3BrowseTokens(requestParameters: ListWeb3BrowseTokensRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3BrowseTokensResponse> {
    const response = await this.listWeb3BrowseTokensRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Open bundle listings (2–30 NFTs for one price), newest first, by chain or by a contract any item is from.
   */
  async listWeb3BundlesRaw(requestParameters: ListWeb3BundlesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3BundlesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.contract !== undefined) {
      queryParameters['contract'] = requestParameters.contract;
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
      path: `/v1/web3/bundles`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3BundlesResponseFromJSON(jsonValue));
  }

  /**
   * Open bundle listings (2–30 NFTs for one price), newest first, by chain or by a contract any item is from.
   */
  async listWeb3Bundles(requestParameters: ListWeb3BundlesRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3BundlesResponse> {
    const response = await this.listWeb3BundlesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Daily floor, sales, volume, holders and listed count for a collection, oldest first (up to 365 days).
   */
  async listWeb3CollectionHistoryRaw(requestParameters: ListWeb3CollectionHistoryRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3CollectionHistoryResponse>> {
    if (requestParameters.chain === null || requestParameters.chain === undefined) {
      throw new runtime.RequiredError('chain','Required parameter requestParameters.chain was null or undefined when calling listWeb3CollectionHistory.');
    }

    if (requestParameters.contract === null || requestParameters.contract === undefined) {
      throw new runtime.RequiredError('contract','Required parameter requestParameters.contract was null or undefined when calling listWeb3CollectionHistory.');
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
      path: `/v1/web3/collections/{chain}/{contract}/history`.replace(`{${"chain"}}`, encodeURIComponent(String(requestParameters.chain))).replace(`{${"contract"}}`, encodeURIComponent(String(requestParameters.contract))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3CollectionHistoryResponseFromJSON(jsonValue));
  }

  /**
   * Daily floor, sales, volume, holders and listed count for a collection, oldest first (up to 365 days).
   */
  async listWeb3CollectionHistory(requestParameters: ListWeb3CollectionHistoryRequest, initOverrides?: RequestInit): Promise<ListWeb3CollectionHistoryResponse> {
    const response = await this.listWeb3CollectionHistoryRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Collections ranked by 30-day Crossly volume, with floor and listed count.
   */
  async listWeb3CollectionsRaw(requestParameters: ListWeb3CollectionsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3CollectionsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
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
      path: `/v1/web3/collections`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3CollectionsResponseFromJSON(jsonValue));
  }

  /**
   * Collections ranked by 30-day Crossly volume, with floor and listed count.
   */
  async listWeb3Collections(requestParameters: ListWeb3CollectionsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3CollectionsResponse> {
    const response = await this.listWeb3CollectionsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Collections you are the creator of: your launches, and contracts you claimed by owning them.
   */
  async listWeb3CreatorCollectionsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3CreatorCollectionsResponse>> {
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
      path: `/v1/web3/creator/collections`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3CreatorCollectionsResponseFromJSON(jsonValue));
  }

  /**
   * Collections you are the creator of: your launches, and contracts you claimed by owning them.
   */
  async listWeb3CreatorCollections(initOverrides?: RequestInit): Promise<ListWeb3CreatorCollectionsResponse> {
    const response = await this.listWeb3CreatorCollectionsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Upcoming and live NFT drops (curated mints on the creator\'s own page), soonest first, with whether you asked to be reminded.
   */
  async listWeb3DropsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3DropsResponse>> {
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
      path: `/v1/web3/drops`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3DropsResponseFromJSON(jsonValue));
  }

  /**
   * Upcoming and live NFT drops (curated mints on the creator\'s own page), soonest first, with whether you asked to be reminded.
   */
  async listWeb3Drops(initOverrides?: RequestInit): Promise<ListWeb3DropsResponse> {
    const response = await this.listWeb3DropsRaw(initOverrides);
    return await response.value();
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders. Your Collection holders deals in the old holder-perk shape, best first.
   */
  async listWeb3HolderPerksRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3HolderPerksResponse>> {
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
      path: `/v1/web3/holder-perks`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3HolderPerksResponseFromJSON(jsonValue));
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders. Your Collection holders deals in the old holder-perk shape, best first.
   */
  async listWeb3HolderPerks(initOverrides?: RequestInit): Promise<ListWeb3HolderPerksResponse> {
    const response = await this.listWeb3HolderPerksRaw(initOverrides);
    return await response.value();
  }

  /**
   * The perks holders of this launch’s collection get (percent off your shop, early drop access, a World item, a loyalty tier, live early entry, an event ticket).
   */
  async listWeb3LaunchPerksRaw(requestParameters: ListWeb3LaunchPerksRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3LaunchPerksResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling listWeb3LaunchPerks.');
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
      path: `/v1/web3/launches/{id}/perks`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3LaunchPerksResponseFromJSON(jsonValue));
  }

  /**
   * The perks holders of this launch’s collection get (percent off your shop, early drop access, a World item, a loyalty tier, live early entry, an event ticket).
   */
  async listWeb3LaunchPerks(requestParameters: ListWeb3LaunchPerksRequest, initOverrides?: RequestInit): Promise<ListWeb3LaunchPerksResponse> {
    const response = await this.listWeb3LaunchPerksRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your launchpad collections (drafts and live), newest first, with minted count and phase.
   */
  async listWeb3LaunchesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3LaunchesResponse>> {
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
      path: `/v1/web3/launches`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3LaunchesResponseFromJSON(jsonValue));
  }

  /**
   * Your launchpad collections (drafts and live), newest first, with minted count and phase.
   */
  async listWeb3Launches(initOverrides?: RequestInit): Promise<ListWeb3LaunchesResponse> {
    const response = await this.listWeb3LaunchesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Open NFT listings in the Crossly book — the cheapest per token.
   */
  async listWeb3ListingsRaw(requestParameters: ListWeb3ListingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3ListingsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.page !== undefined) {
      queryParameters['page'] = requestParameters.page;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.contract !== undefined) {
      queryParameters['contract'] = requestParameters.contract;
    }

    if (requestParameters.sort !== undefined) {
      queryParameters['sort'] = requestParameters.sort;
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
      path: `/v1/web3/listings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3ListingsResponseFromJSON(jsonValue));
  }

  /**
   * Open NFT listings in the Crossly book — the cheapest per token.
   */
  async listWeb3Listings(requestParameters: ListWeb3ListingsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3ListingsResponse> {
    const response = await this.listWeb3ListingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your own marketplace API keys (last four characters only) and whether Crossly\'s key covers each marketplace.
   */
  async listWeb3MarketplaceKeysRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3MarketplaceKeysResponse>> {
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
      path: `/v1/web3/marketplace-keys`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3MarketplaceKeysResponseFromJSON(jsonValue));
  }

  /**
   * Your own marketplace API keys (last four characters only) and whether Crossly\'s key covers each marketplace.
   */
  async listWeb3MarketplaceKeys(initOverrides?: RequestInit): Promise<ListWeb3MarketplaceKeysResponse> {
    const response = await this.listWeb3MarketplaceKeysRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the NFTs in your inventory, imported from your linked wallets.
   */
  async listWeb3NftsRaw(requestParameters: ListWeb3NftsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3NftsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.walletId !== undefined) {
      queryParameters['walletId'] = requestParameters.walletId;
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
      path: `/v1/web3/nfts`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3NftsResponseFromJSON(jsonValue));
  }

  /**
   * List the NFTs in your inventory, imported from your linked wallets.
   */
  async listWeb3Nfts(requestParameters: ListWeb3NftsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3NftsResponse> {
    const response = await this.listWeb3NftsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Your orders in the Crossly book (listings and offers), any status. With X-Storefront-Id: that store\'s listings (offers always).
   */
  async listWeb3OrdersRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3OrdersResponse>> {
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
      path: `/v1/web3/orders`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3OrdersResponseFromJSON(jsonValue));
  }

  /**
   * Your orders in the Crossly book (listings and offers), any status. With X-Storefront-Id: that store\'s listings (offers always).
   */
  async listWeb3Orders(initOverrides?: RequestInit): Promise<ListWeb3OrdersResponse> {
    const response = await this.listWeb3OrdersRaw(initOverrides);
    return await response.value();
  }

  /**
   * NFTs your linked wallets bought — on Crossly or any marketplace the chain feed saw — newest first, with price and whether you still hold each.
   */
  async listWeb3PurchasesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3PurchasesResponse>> {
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
      path: `/v1/web3/purchases`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3PurchasesResponseFromJSON(jsonValue));
  }

  /**
   * NFTs your linked wallets bought — on Crossly or any marketplace the chain feed saw — newest first, with price and whether you still hold each.
   */
  async listWeb3Purchases(initOverrides?: RequestInit): Promise<ListWeb3PurchasesResponse> {
    const response = await this.listWeb3PurchasesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Collections by sales volume over 24h, 7d or 30d, in one coin: the ETH chains together, or Polygon / Solana on their own.
   */
  async listWeb3RankingsRaw(requestParameters: ListWeb3RankingsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3RankingsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.window !== undefined) {
      queryParameters['window'] = requestParameters.window;
    }

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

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
      path: `/v1/web3/rankings`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3RankingsResponseFromJSON(jsonValue));
  }

  /**
   * Collections by sales volume over 24h, 7d or 30d, in one coin: the ETH chains together, or Polygon / Solana on their own.
   */
  async listWeb3Rankings(requestParameters: ListWeb3RankingsRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3RankingsResponse> {
    const response = await this.listWeb3RankingsRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Private listings reserved for one of your linked wallets — only you can see or buy them.
   */
  async listWeb3ReservedRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3BundlesResponse>> {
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
      path: `/v1/web3/reserved`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3BundlesResponseFromJSON(jsonValue));
  }

  /**
   * Private listings reserved for one of your linked wallets — only you can see or buy them.
   */
  async listWeb3Reserved(initOverrides?: RequestInit): Promise<ListWeb3BundlesResponse> {
    const response = await this.listWeb3ReservedRaw(initOverrides);
    return await response.value();
  }

  /**
   * The latest NFT sales across the directory, from the chain (Seaport and Blur) and the Crossly book, newest first; page with `before`.
   */
  async listWeb3SalesRaw(requestParameters: ListWeb3SalesRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3SalesResponse>> {
    const queryParameters: any = {};

    if (requestParameters.chain !== undefined) {
      queryParameters['chain'] = requestParameters.chain;
    }

    if (requestParameters.category !== undefined) {
      queryParameters['category'] = requestParameters.category;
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
      path: `/v1/web3/sales`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3SalesResponseFromJSON(jsonValue));
  }

  /**
   * The latest NFT sales across the directory, from the chain (Seaport and Blur) and the Crossly book, newest first; page with `before`.
   */
  async listWeb3Sales(requestParameters: ListWeb3SalesRequest = {}, initOverrides?: RequestInit): Promise<ListWeb3SalesResponse> {
    const response = await this.listWeb3SalesRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Find collections by contract address (every chain) or by name.
   */
  async listWeb3SearchRaw(requestParameters: ListWeb3SearchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3SearchResponse>> {
    if (requestParameters.q === null || requestParameters.q === undefined) {
      throw new runtime.RequiredError('q','Required parameter requestParameters.q was null or undefined when calling listWeb3Search.');
    }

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
      path: `/v1/web3/search`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3SearchResponseFromJSON(jsonValue));
  }

  /**
   * Find collections by contract address (every chain) or by name.
   */
  async listWeb3Search(requestParameters: ListWeb3SearchRequest, initOverrides?: RequestInit): Promise<ListWeb3SearchResponse> {
    const response = await this.listWeb3SearchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Find tokens by collection name and number: \'pudgy 42\', \'Bored Ape #1234\'.
   */
  async listWeb3SearchTokensRaw(requestParameters: ListWeb3SearchTokensRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3SearchTokensResponse>> {
    if (requestParameters.q === null || requestParameters.q === undefined) {
      throw new runtime.RequiredError('q','Required parameter requestParameters.q was null or undefined when calling listWeb3SearchTokens.');
    }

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
      path: `/v1/web3/search/tokens`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3SearchTokensResponseFromJSON(jsonValue));
  }

  /**
   * Find tokens by collection name and number: \'pudgy 42\', \'Bored Ape #1234\'.
   */
  async listWeb3SearchTokens(requestParameters: ListWeb3SearchTokensRequest, initOverrides?: RequestInit): Promise<ListWeb3SearchTokensResponse> {
    const response = await this.listWeb3SearchTokensRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * The native-coin balance (SOL, ETH, POL, …) of each of the store\'s selling wallets, read on chain.
   */
  async listWeb3StoreWalletBalancesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3StoreWalletBalancesResponse>> {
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
      path: `/v1/web3/store-wallets/balances`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3StoreWalletBalancesResponseFromJSON(jsonValue));
  }

  /**
   * The native-coin balance (SOL, ETH, POL, …) of each of the store\'s selling wallets, read on chain.
   */
  async listWeb3StoreWalletBalances(initOverrides?: RequestInit): Promise<ListWeb3StoreWalletBalancesResponse> {
    const response = await this.listWeb3StoreWalletBalancesRaw(initOverrides);
    return await response.value();
  }

  /**
   * Each NFT marketplace\'s status for this store: Live only with a usable API key AND a verified store wallet of its network switched on for it. `keyMode` is `crossly` (Crossly\'s key, nothing to set up) or `own_key` (connect your own key).
   */
  async listWeb3StoreWalletMarketplacesRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3StoreWalletMarketplacesResponse>> {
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
      path: `/v1/web3/store-wallets/marketplaces`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3StoreWalletMarketplacesResponseFromJSON(jsonValue));
  }

  /**
   * Each NFT marketplace\'s status for this store: Live only with a usable API key AND a verified store wallet of its network switched on for it. `keyMode` is `crossly` (Crossly\'s key, nothing to set up) or `own_key` (connect your own key).
   */
  async listWeb3StoreWalletMarketplaces(initOverrides?: RequestInit): Promise<ListWeb3StoreWalletMarketplacesResponse> {
    const response = await this.listWeb3StoreWalletMarketplacesRaw(initOverrides);
    return await response.value();
  }

  /**
   * List the store\'s selling wallets (X-Storefront-Id; default store when omitted).
   */
  async listWeb3StoreWalletsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3StoreWalletsResponse>> {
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
      path: `/v1/web3/store-wallets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3StoreWalletsResponseFromJSON(jsonValue));
  }

  /**
   * List the store\'s selling wallets (X-Storefront-Id; default store when omitted).
   */
  async listWeb3StoreWallets(initOverrides?: RequestInit): Promise<ListWeb3StoreWalletsResponse> {
    const response = await this.listWeb3StoreWalletsRaw(initOverrides);
    return await response.value();
  }

  /**
   * List your verified, linked wallets (EVM and Solana).
   */
  async listWeb3WalletsRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3WalletsResponse>> {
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
      path: `/v1/web3/wallets`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3WalletsResponseFromJSON(jsonValue));
  }

  /**
   * List your verified, linked wallets (EVM and Solana).
   */
  async listWeb3Wallets(initOverrides?: RequestInit): Promise<ListWeb3WalletsResponse> {
    const response = await this.listWeb3WalletsRaw(initOverrides);
    return await response.value();
  }

  /**
   * Your favourited NFTs, with the cheapest open Crossly listing and the last sale of each.
   */
  async listWeb3WatchlistRaw(initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3WatchlistResponse>> {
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
      path: `/v1/web3/watchlist`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3WatchlistResponseFromJSON(jsonValue));
  }

  /**
   * Your favourited NFTs, with the cheapest open Crossly listing and the last sale of each.
   */
  async listWeb3Watchlist(initOverrides?: RequestInit): Promise<ListWeb3WatchlistResponse> {
    const response = await this.listWeb3WatchlistRaw(initOverrides);
    return await response.value();
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders. Set the percent off (100–5000 bps) holders of a collection get in your store (the key’s store, else the default); one per collection.
   */
  async updateWeb3HolderPerkRaw(requestParameters: UpdateWeb3HolderPerkOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3HolderPerkResponse>> {
    if (requestParameters.updateWeb3HolderPerkRequest === null || requestParameters.updateWeb3HolderPerkRequest === undefined) {
      throw new runtime.RequiredError('updateWeb3HolderPerkRequest','Required parameter requestParameters.updateWeb3HolderPerkRequest was null or undefined when calling updateWeb3HolderPerk.');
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
      path: `/v1/web3/holder-perks`,
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWeb3HolderPerkRequestToJSON(requestParameters.updateWeb3HolderPerkRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3HolderPerkResponseFromJSON(jsonValue));
  }

  /**
   * DEPRECATED: use /api/v1/discounts/holders. Set the percent off (100–5000 bps) holders of a collection get in your store (the key’s store, else the default); one per collection.
   */
  async updateWeb3HolderPerk(requestParameters: UpdateWeb3HolderPerkOperationRequest, initOverrides?: RequestInit): Promise<UpdateWeb3HolderPerkResponse> {
    const response = await this.updateWeb3HolderPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Edit a launch draft (or a failed deploy) before it deploys: any creation field except chain and owner. The schedule is re-checked; 409 once live.
   */
  async updateWeb3LaunchRaw(requestParameters: UpdateWeb3LaunchRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3LaunchResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWeb3Launch.');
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
      path: `/v1/web3/launches/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3LaunchResponseFromJSON(jsonValue));
  }

  /**
   * Edit a launch draft (or a failed deploy) before it deploys: any creation field except chain and owner. The schedule is re-checked; 409 once live.
   */
  async updateWeb3Launch(requestParameters: UpdateWeb3LaunchRequest, initOverrides?: RequestInit): Promise<UpdateWeb3LaunchResponse> {
    const response = await this.updateWeb3LaunchRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace the early-phase allowlist (up to 10,000 wallets). EVM live launches get back `rootTx`, the setAllowlistRoot transaction for the owner wallet.
   */
  async updateWeb3LaunchAllowlistRaw(requestParameters: UpdateWeb3LaunchAllowlistRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3LaunchAllowlistResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWeb3LaunchAllowlist.');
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
      path: `/v1/web3/launches/{id}/allowlist`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3LaunchAllowlistResponseFromJSON(jsonValue));
  }

  /**
   * Replace the early-phase allowlist (up to 10,000 wallets). EVM live launches get back `rootTx`, the setAllowlistRoot transaction for the owner wallet.
   */
  async updateWeb3LaunchAllowlist(requestParameters: UpdateWeb3LaunchAllowlistRequest, initOverrides?: RequestInit): Promise<UpdateWeb3LaunchAllowlistResponse> {
    const response = await this.updateWeb3LaunchAllowlistRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Replace a launch’s collection perks: `{ perks: [{ config: { type, ... }, active }] }`, one per type; a type left out is removed.
   */
  async updateWeb3LaunchPerkRaw(requestParameters: UpdateWeb3LaunchPerkRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3LaunchPerksResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWeb3LaunchPerk.');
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
      path: `/v1/web3/launches/{id}/perks`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3LaunchPerksResponseFromJSON(jsonValue));
  }

  /**
   * Replace a launch’s collection perks: `{ perks: [{ config: { type, ... }, active }] }`, one per type; a type left out is removed.
   */
  async updateWeb3LaunchPerk(requestParameters: UpdateWeb3LaunchPerkRequest, initOverrides?: RequestInit): Promise<ListWeb3LaunchPerksResponse> {
    const response = await this.updateWeb3LaunchPerkRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Save your own API key for a marketplace (checked against the marketplace first where it can be); stored encrypted.
   */
  async updateWeb3MarketplaceKeyRaw(requestParameters: UpdateWeb3MarketplaceKeyOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3MarketplaceKeysItem>> {
    if (requestParameters.marketplace === null || requestParameters.marketplace === undefined) {
      throw new runtime.RequiredError('marketplace','Required parameter requestParameters.marketplace was null or undefined when calling updateWeb3MarketplaceKey.');
    }

    if (requestParameters.updateWeb3MarketplaceKeyRequest === null || requestParameters.updateWeb3MarketplaceKeyRequest === undefined) {
      throw new runtime.RequiredError('updateWeb3MarketplaceKeyRequest','Required parameter requestParameters.updateWeb3MarketplaceKeyRequest was null or undefined when calling updateWeb3MarketplaceKey.');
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
      path: `/v1/web3/marketplace-keys/{marketplace}`.replace(`{${"marketplace"}}`, encodeURIComponent(String(requestParameters.marketplace))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWeb3MarketplaceKeyRequestToJSON(requestParameters.updateWeb3MarketplaceKeyRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3MarketplaceKeysItemFromJSON(jsonValue));
  }

  /**
   * Save your own API key for a marketplace (checked against the marketplace first where it can be); stored encrypted.
   */
  async updateWeb3MarketplaceKey(requestParameters: UpdateWeb3MarketplaceKeyOperationRequest, initOverrides?: RequestInit): Promise<ListWeb3MarketplaceKeysItem> {
    const response = await this.updateWeb3MarketplaceKeyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Turn on or off whether syncing this store wallet adds new NFTs to the store’s inventory (X-Storefront-Id).
   */
  async updateWeb3StoreWalletRaw(requestParameters: UpdateWeb3StoreWalletOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3StoreWalletResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling updateWeb3StoreWallet.');
    }

    if (requestParameters.updateWeb3StoreWalletRequest === null || requestParameters.updateWeb3StoreWalletRequest === undefined) {
      throw new runtime.RequiredError('updateWeb3StoreWalletRequest','Required parameter requestParameters.updateWeb3StoreWalletRequest was null or undefined when calling updateWeb3StoreWallet.');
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
      path: `/v1/web3/store-wallets/{walletId}`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
      body: UpdateWeb3StoreWalletRequestToJSON(requestParameters.updateWeb3StoreWalletRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3StoreWalletResponseFromJSON(jsonValue));
  }

  /**
   * Turn on or off whether syncing this store wallet adds new NFTs to the store’s inventory (X-Storefront-Id).
   */
  async updateWeb3StoreWallet(requestParameters: UpdateWeb3StoreWalletOperationRequest, initOverrides?: RequestInit): Promise<UpdateWeb3StoreWalletResponse> {
    const response = await this.updateWeb3StoreWalletRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Make a linked wallet the store\'s default selling wallet on its network (EVM or Solana).
   */
  async updateWeb3StoreWalletDefaultRaw(requestParameters: UpdateWeb3StoreWalletDefaultRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListWeb3StoreWalletsResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling updateWeb3StoreWalletDefault.');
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
      path: `/v1/web3/store-wallets/{walletId}/default`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListWeb3StoreWalletsResponseFromJSON(jsonValue));
  }

  /**
   * Make a linked wallet the store\'s default selling wallet on its network (EVM or Solana).
   */
  async updateWeb3StoreWalletDefault(requestParameters: UpdateWeb3StoreWalletDefaultRequest, initOverrides?: RequestInit): Promise<ListWeb3StoreWalletsResponse> {
    const response = await this.updateWeb3StoreWalletDefaultRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Switch one NFT marketplace (opensea, rarible on EVM; magic_eden, tensor on Solana) on or off for a store wallet: `{ enabled }`.
   */
  async updateWeb3StoreWalletMarketplaceRaw(requestParameters: UpdateWeb3StoreWalletMarketplaceRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3StoreWalletResponse>> {
    if (requestParameters.walletId === null || requestParameters.walletId === undefined) {
      throw new runtime.RequiredError('walletId','Required parameter requestParameters.walletId was null or undefined when calling updateWeb3StoreWalletMarketplace.');
    }

    if (requestParameters.marketplace === null || requestParameters.marketplace === undefined) {
      throw new runtime.RequiredError('marketplace','Required parameter requestParameters.marketplace was null or undefined when calling updateWeb3StoreWalletMarketplace.');
    }

    if (requestParameters.enabledRequest === null || requestParameters.enabledRequest === undefined) {
      throw new runtime.RequiredError('enabledRequest','Required parameter requestParameters.enabledRequest was null or undefined when calling updateWeb3StoreWalletMarketplace.');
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
      path: `/v1/web3/store-wallets/{walletId}/marketplaces/{marketplace}`.replace(`{${"walletId"}}`, encodeURIComponent(String(requestParameters.walletId))).replace(`{${"marketplace"}}`, encodeURIComponent(String(requestParameters.marketplace))),
      method: 'PUT',
      headers: headerParameters,
      query: queryParameters,
      body: EnabledRequestToJSON(requestParameters.enabledRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3StoreWalletResponseFromJSON(jsonValue));
  }

  /**
   * Switch one NFT marketplace (opensea, rarible on EVM; magic_eden, tensor on Solana) on or off for a store wallet: `{ enabled }`.
   */
  async updateWeb3StoreWalletMarketplace(requestParameters: UpdateWeb3StoreWalletMarketplaceRequest, initOverrides?: RequestInit): Promise<UpdateWeb3StoreWalletResponse> {
    const response = await this.updateWeb3StoreWalletMarketplaceRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Change a linked wallet: `autoImport` (a sync adds new NFTs to inventory; off, it only refreshes the ones there) and `label`.
   */
  async updateWeb3WalletRaw(requestParameters: UpdateWeb3WalletRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<UpdateWeb3WalletResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling updateWeb3Wallet.');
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
      path: `/v1/web3/wallets/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'PATCH',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => UpdateWeb3WalletResponseFromJSON(jsonValue));
  }

  /**
   * Change a linked wallet: `autoImport` (a sync adds new NFTs to inventory; off, it only refreshes the ones there) and `label`.
   */
  async updateWeb3Wallet(requestParameters: UpdateWeb3WalletRequest, initOverrides?: RequestInit): Promise<UpdateWeb3WalletResponse> {
    const response = await this.updateWeb3WalletRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum CreateWeb3SolanaListTxMarketplaceEnum {
  Crossly = 'crossly',
  Tensor = 'tensor',
  MagicEden = 'magic_eden'
}
export enum CreateWeb3SolanaListingMarketplaceEnum {
  Crossly = 'crossly',
  Tensor = 'tensor',
  MagicEden = 'magic_eden'
}
export enum DeleteWeb3MarketplaceKeyMarketplaceEnum {
  Opensea = 'opensea',
  Tensor = 'tensor',
  MagicEden = 'magic_eden',
  Rarible = 'rarible'
}
export enum GetWeb3BrowseChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum GetWeb3BrowseCategoryEnum {
  Pfps = 'pfps',
  Art = 'art',
  Gaming = 'gaming',
  Memberships = 'memberships',
  Music = 'music',
  Photography = 'photography',
  SportsCollectibles = 'sports-collectibles',
  PhysicalCollectibles = 'physical-collectibles',
  VirtualWorlds = 'virtual-worlds',
  Domains = 'domains'
}
export enum GetWeb3CollectionItemSortEnum {
  Id = 'id',
  Price = 'price',
  Rarity = 'rarity'
}
export enum GetWeb3CrosslistQuoteChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3ActivityChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3AuctionsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3BrowseCollectionsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3BrowseCollectionsCategoryEnum {
  Pfps = 'pfps',
  Art = 'art',
  Gaming = 'gaming',
  Memberships = 'memberships',
  Music = 'music',
  Photography = 'photography',
  SportsCollectibles = 'sports-collectibles',
  PhysicalCollectibles = 'physical-collectibles',
  VirtualWorlds = 'virtual-worlds',
  Domains = 'domains'
}
export enum ListWeb3BrowseCollectionsSortEnum {
  Name = 'name',
  New = 'new',
  Hot = 'hot',
  Floor = 'floor',
  Volume = 'volume'
}
export enum ListWeb3BrowseTokensChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3BrowseTokensCategoryEnum {
  Pfps = 'pfps',
  Art = 'art',
  Gaming = 'gaming',
  Memberships = 'memberships',
  Music = 'music',
  Photography = 'photography',
  SportsCollectibles = 'sports-collectibles',
  PhysicalCollectibles = 'physical-collectibles',
  VirtualWorlds = 'virtual-worlds',
  Domains = 'domains'
}
export enum ListWeb3BundlesChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3CollectionsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3ListingsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3ListingsSortEnum {
  PriceAsc = 'price_asc',
  PriceDesc = 'price_desc',
  Recent = 'recent'
}
export enum ListWeb3NftsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3RankingsWindowEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}
export enum ListWeb3RankingsChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3RankingsCategoryEnum {
  Pfps = 'pfps',
  Art = 'art',
  Gaming = 'gaming',
  Memberships = 'memberships',
  Music = 'music',
  Photography = 'photography',
  SportsCollectibles = 'sports-collectibles',
  PhysicalCollectibles = 'physical-collectibles',
  VirtualWorlds = 'virtual-worlds',
  Domains = 'domains'
}
export enum ListWeb3SalesChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}
export enum ListWeb3SalesCategoryEnum {
  Pfps = 'pfps',
  Art = 'art',
  Gaming = 'gaming',
  Memberships = 'memberships',
  Music = 'music',
  Photography = 'photography',
  SportsCollectibles = 'sports-collectibles',
  PhysicalCollectibles = 'physical-collectibles',
  VirtualWorlds = 'virtual-worlds',
  Domains = 'domains'
}
export enum UpdateWeb3MarketplaceKeyMarketplaceEnum {
  Opensea = 'opensea',
  Tensor = 'tensor',
  MagicEden = 'magic_eden',
  Rarible = 'rarible'
}
export enum UpdateWeb3StoreWalletMarketplaceMarketplaceEnum {
  Opensea = 'opensea',
  Rarible = 'rarible',
  MagicEden = 'magic_eden',
  Tensor = 'tensor'
}
