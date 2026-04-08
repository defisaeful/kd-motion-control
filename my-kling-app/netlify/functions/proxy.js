exports.handler = async function(event, context) {
  // Ambil path dari query parameter
  const path = event.queryStringParameters.path;

  if (!path) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Path parameter is required' })
    };
  }

  const targetUrl = `https://api.freepik.com${path}`;

  try {
    const options = {
      method: event.httpMethod,
      headers: {
        'x-freepik-api-key': event.headers['x-freepik-api-key'],
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    };

    // Jika ini POST request, sertakan datanya
    if (event.httpMethod !== 'GET' && event.httpMethod !== 'HEAD' && event.body) {
      options.body = event.body; 
    }

    // Tembak ke API Freepik
    const freepikResponse = await fetch(targetUrl, options);
    const data = await freepikResponse.json();

    // Kembalikan ke Frontend
    return {
      statusCode: freepikResponse.status,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error('Proxy Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal Server Error', message: error.message })
    };
  }
};