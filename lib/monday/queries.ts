export const GET_NEWS_ITEMS = `
  query GetNewsItems($boardId: ID!, $limit: Int!, $cursor: String) {
    boards(ids: [$boardId]) {
      items_page(limit: $limit, cursor: $cursor) {
        cursor
        items {
          id
          name
          column_values(ids: [
            "category",
            "publish_date",
            "image_url",
            "body",
            "excerpt",
            "status",
            "featured"
          ]) {
            id
            text
            value
          }
        }
      }
    }
  }
`;

export const GET_EVENTS = `
  query GetEvents($boardId: ID!, $limit: Int!, $cursor: String) {
    boards(ids: [$boardId]) {
      items_page(limit: $limit, cursor: $cursor) {
        cursor
        items {
          id
          name
          column_values(ids: [
            "event_date",
            "location",
            "rsvp_url",
            "category",
            "featured",
            "status"
          ]) {
            id
            text
            value
          }
        }
      }
    }
  }
`;

export const GET_ALERTS = `
  query GetAlerts($boardId: ID!) {
    boards(ids: [$boardId]) {
      items_page(limit: 50) {
        items {
          id
          name
          column_values(ids: [
            "message",
            "priority",
            "expires_at",
            "status"
          ]) {
            id
            text
            value
          }
        }
      }
    }
  }
`;
