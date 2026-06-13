import { NextResponse } from 'next/server';

// Ye function server-side par kaam karega (Client browser par nahi)
// Iska main kaam hai server-to-server request bhejkar CORS restriction ko बाईपास karna.
export async function POST(request) {
    try {
        // Frontend se jo parameters aaye hain unhe nikalo
        const { url, method, headers, body } = await request.json();

        // Pehle check karo ki URL sahi format me hai ya nahi
        if (!url || !url.startsWith('http')) {
            return NextResponse.json(
                { error: 'Bhai, URL sahi nahi hai. Shuruat me http ya https lagao.' },
                { status: 400 }
            );
        }

        // Target server ke liye config setup
        const config = {
            method: method || 'GET',
            headers: headers || {},
        };

        // Agar request GET nahi hai, toh body data ko string me badal kar bhejenge
        if (method !== 'GET' && body) {
            config.body = typeof body === 'object' ? JSON.stringify(body) : body;
        }

        // Yahan par asli server-side call ho rahi hai (Ispe browser ka koi control nahi hai)
        const response = await fetch(url, config);
        let responseData;
        
        // Response kis type ka aaya hai (JSON hai ya simple text) use handle karo
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            responseData = await response.json();
        } else {
            responseData = await response.text();
        }

        // Saara data wrap karke frontend dashboard ko wapas lauta do
        return NextResponse.json({
            status: response.status,
            statusText: response.statusText,
            data: responseData
        });

    } catch (error) {
        // Agar target server down hai ya timeout ho gaya toh ye backup block chalega
        return NextResponse.json(
            { error: 'Remote server se connect karne me dikkat hui.', details: error.message },
            { status: 500 }
        );
    }
}