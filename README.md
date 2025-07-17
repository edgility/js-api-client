# @edgility/api-client

A TypeScript/JavaScript client library for the Edgility SMS API, built with modern axios and full TypeScript support.

## Installation

```bash
npm install @edgility/api-client
```

```bash
yarn add @edgility/api-client
```

## Quick Start

```javascript
import ApiClient from '@edgility/api-client';

const client = new ApiClient({
  basePath: 'https://your-api-endpoint.com/api/v1',
  apiKey: {
    accessToken: 'your-access-token',
    tokenId: 'your-token-id'
  }
});

// Send SMS
const result = await client.sendSms([{
  to: '+1234567890',
  from: 'YourBrand',
  body: 'Hello from Edgility!'
}]);
```

## Configuration

### Authentication

#### API Key Authentication
```javascript
const client = new ApiClient({
  basePath: 'https://your-api-endpoint.com/api/v1',
  apiKey: {
    accessToken: 'your-access-token',
    tokenId: 'your-token-id'
  }
});
```

### Response Error Handling

```javascript
const client = new ApiClient({
  basePath: 'https://your-api-endpoint.com/api/v1',
  apiKey: {
    accessToken: 'your-access-token',
    tokenId: 'your-token-id'
  },
  
  // Custom response error handler
  interceptors: {
    responseError: (error) => {
      // Handle response errors
      return Promise.reject(error);
    }
  }
});
```

## API Methods

### SMS Operations

#### Send SMS
Send SMS messages to one or more recipients.

```javascript
const result = await client.sendSms([
  {
    to: '+1234567890',
    from: 'YourBrand',
    body: 'Hello World!',
    campaign: 'marketing-campaign', // optional
    reference: 'ref-123', // optional
    date: '2024-01-01T10:00:00Z' // optional, schedule for later
  }
], {
  reject_duplicates: true, // optional, prevent duplicate messages
  reject_duplicates_by_recipient: false // optional, prevent duplicates per recipient
});

console.log(result.data.messages); // Successfully sent messages
console.log(result.data.errors); // Failed messages
console.log(result.data.meta.totalCredits); // Credits used
```

#### Dry Run SMS
Test SMS sending without actually sending messages (useful for validation and cost estimation).

```javascript
const dryResult = await client.sendSmsDry([
  {
    to: '+1234567890',
    from: 'YourBrand',
    body: 'Test message'
  }
]);

console.log(dryResult.data.meta.totalCredits); // Credits that would be used
console.log(dryResult.data.meta.hasSufficientCredits); // Whether you have enough credits
console.log(dryResult.data.messages); // Validation results
```

### Account Operations

#### Get Account Details
```javascript
const account = await client.getAccount();
console.log(account.data); // Account information
```

#### Get Sender IDs
```javascript
const senderIds = await client.getSenderIds({
  cursor: 'optional-cursor-for-pagination'
});
console.log(senderIds.data); // List of sender IDs
```

#### Get Sender IDs for Specific Number
```javascript
const senderIds = await client.getSenderIdsForNumber('+1234567890', {
  cursor: 'optional-cursor-for-pagination'
});
console.log(senderIds.data); // Sender IDs available for this number
```

### Templates Operations

#### Get Templates
```javascript
const templates = await client.getTemplates();
console.log(templates.data); // List of SMS templates
```

### Contacts Operations

#### Get Contacts
```javascript
const contacts = await client.getContacts({
  cursor: 'optional-cursor-for-pagination'
});
console.log(contacts.data); // List of contacts
```

#### Create Contact
```javascript
const newContact = await client.createContact({
  name: 'John Doe',
  phone: '+1234567890',
  email: 'john@example.com', // optional
  // ... other contact fields
});
console.log(newContact.data); // Created contact
```

#### Update Contact
```javascript
const updatedContact = await client.updateContact('contact-id', {
  name: 'Jane Doe',
  phone: '+1234567890',
  email: 'jane@example.com'
});
console.log(updatedContact.data); // Updated contact
```

## TypeScript Support

The library is fully typed with TypeScript. Here are the main types:

```typescript
import ApiClient from '@edgility/api-client';

// SMS message structure
interface SendSmsMessage {
  to: string;
  from: string;
  body: string;
  campaign?: string;
  reference?: string;
  date?: string;
}

// SMS options
interface SendSmsOptions {
  reject_duplicates?: boolean;
  reject_duplicates_by_recipient?: boolean;
}

// Client configuration
interface Config {
  apiKey?: {
    accessToken: string;
    tokenId: string;
  };
  basePath?: string;
  interceptors?: {
    responseError?: (error: any) => any;
  };
}
```

## Error Handling

The client includes comprehensive error handling:

```javascript
try {
  const result = await client.sendSms([{
    to: '+1234567890',
    from: 'YourBrand',
    body: 'Hello World!'
  }]);
  
  // Check for individual message errors
  if (result.data.errors.length > 0) {
    console.error('Some messages failed:', result.data.errors);
  }
  
  console.log('Messages sent:', result.data.messages);
} catch (error) {
  console.error('API request failed:', error);
}
```

### Handling 422 Validation Errors

```javascript
try {
  const result = await client.sendSms([{
    to: 'invalid-phone-number',
    from: 'YourBrand',
    body: 'Hello World!'
  }]);
} catch (error) {
  if (error.response && error.response.status === 422) {
    console.error('Validation error:', error.response.data);
    // Handle validation errors - e.g., invalid phone number, missing required fields
  } else {
    console.error('Other error:', error);
  }
}
```

## Response Structure

All API responses follow a consistent structure:

```javascript
{
  data: {
    // Main response data
    messages: [...], // For SMS operations
    meta: {
      // Metadata about the operation
      totalCredits: 5,
      totalMessages: 1,
      totalParts: 1
    }
  },
  meta: {
    // API-level metadata
  },
  links: {
    // Pagination links where applicable
  }
}
```



## License

MIT

## Support

For support, please contact the Edgility team or visit our documentation.
