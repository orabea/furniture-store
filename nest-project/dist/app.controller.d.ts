export declare class AppController {
    getHello(): {
        message: string;
        version: string;
        status: string;
    };
    healthCheck(): {
        status: string;
        timestamp: string;
    };
}
