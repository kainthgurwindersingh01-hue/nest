package com.diaryapp

// Import needed for onCreate
import android.os.Bundle;

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "DiaryApp"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  /**
   * Ensure this onCreate method exists and includes super.onCreate(null)
   * This is needed for react-native-screens initialization.
   */
  override fun onCreate(savedInstanceState: Bundle?) {
    // Important for react-native-screens state restoration
    super.onCreate(null)
    // If your template originally had super.onCreate(savedInstanceState),
    // using super.onCreate(null) is often the required change.
  }
}
