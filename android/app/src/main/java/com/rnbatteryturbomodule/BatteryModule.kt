package com.rnbatteryturbomodule

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.BroadcastReceiver
import android.os.BatteryManager

import android.provider.Settings

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.modules.core.DeviceEventManagerModule

// 1. IMPORT THE GENERATED SPEC (Adjust path if codegen placed it elsewhere)
import com.facebook.fbreact.specs.NativeBatterySpec 

class BatteryModule(
    private val context: ReactApplicationContext
) : NativeBatterySpec(context) {

    // 2. Overriding getName from NativeBatterySpec
    override fun getName(): String = NAME

    // 3. Ensure the return type perfectly matches your Spec definition (Double vs Double/Float)
    override fun getBattery(): Double {
        val batteryManager =
            context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager

        return batteryManager.getIntProperty(
            BatteryManager.BATTERY_PROPERTY_CAPACITY
        ).toDouble()
    }

    override fun getDeviceName(): String {
        // Fetches the name defined in Settings > About Phone > Device Name
        val name = Settings.Global.getString(context.contentResolver, "device_name")
        
        // Fallback to model name if the user hasn't set a custom name
        return name ?: android.os.Build.MODEL
    }

    private val batteryReceiver = object : BroadcastReceiver() {
        override fun onReceive(ctx: Context?, intent: Intent?) {
            val level = getBattery()
            sendEvent(level)
        }
    }

    init {
        context.registerReceiver(
            batteryReceiver,
            IntentFilter(Intent.ACTION_BATTERY_CHANGED)
        )
    }

    private fun sendEvent(level: Double) {
        context
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit("batteryChanged", level)
    }

    // 4. Required overrides for EventEmitters in Native Specs
    override fun addListener(eventName: String?) {}

    override fun removeListeners(count: Double) {}

    override fun invalidate() {
        try {
            context.unregisterReceiver(batteryReceiver)
        } catch (_: Exception) {}

        // 5. Calls the required parent invalidate routine
        super.invalidate()
    }

    companion object {
        const val NAME = "Battery"
    }
}