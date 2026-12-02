#!/bin/sh
# Puts the demo data back before a take (run from the exported copy of the app). See README.md.
TWILIO_ACCOUNT_SID=x TWILIO_MESSAGE_SERVICE_SID=x SUPABASE_AUTH_SMS_TWILIO_AUTH_TOKEN=x npx supabase db reset > /dev/null 2>&1 && echo "demo data reset"
