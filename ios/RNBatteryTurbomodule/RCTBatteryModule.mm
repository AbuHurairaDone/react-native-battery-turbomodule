#import "RCTBatteryModule.h"
#import <UIKit/UIKit.h>

@implementation RCTBatteryModule

RCT_EXPORT_MODULE(Battery)

- (dispatch_queue_t)methodQueue {
    return dispatch_get_main_queue();
}

// Synchronous JSI method
RCT_EXPORT_SYNCHRONOUS_TYPED_METHOD(NSNumber *, getBattery)
{
    [[UIDevice currentDevice] setBatteryMonitoringEnabled:YES];
    float level = [[UIDevice currentDevice] batteryLevel];
    // returns 0-1 on iOS, convert to 0-100
    return @((int)(level * 100));
}

@end