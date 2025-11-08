import React, { useState, useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Upload, Plus, Filter, TrendingUp, Users, School, Award, AlertCircle } from 'lucide-react';

const TrafficSafetyDashboard = () => {
  const [data, setData] = useState([
    { מפקח: "יוסי שטרית", בעלותמשכית: "בעלות", ותק: "4", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "קרית טבעון", סמלמוסד: "340059", שםביתהספר: "אורט גרינברג טבעון" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "1", השתלמויות: "תעבורתי א'+ב'", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "קרית טבעון", סמלמוסד: "462200", שםביתהספר: "שקד" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע + ט", שלבמדריכה: "סיגל", רשות: "זבולון", סמלמוסד: "370023", שםביתהספר: "תיכון יעדים" },
    { מפקח: "", בעלותמשכית: "משכית", ותק: "4", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340174", שםביתהספר: "עירוני א" },
    { מפקח: "", בעלותמשכית: "", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340166", שםביתהספר: "עירוני ב" },
    { מפקח: "יעל בלום", בעלותמשכית: "", ותק: "6", השתלמויות: "רכזים, תעבורתי ועצמאים", חינוךתעבורתי: "", כיתותט: "", דוגלגלי: "", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "", שםביתהספר: "" },
    { מפקח: "יעל בלום", בעלותמשכית: "", ותק: "6", השתלמויות: "רכזים א + תעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340232", שםביתהספר: "בני עקיבא יבנה" },
    { מפקח: "דברת עייני", בעלותמשכית: "משכית", ותק: "5", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "344465", שםביתהספר: "אחוזת ילדים" },
    { מפקח: "דליה צפניה", בעלותמשכית: "משכית", ותק: "7", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "344028", שםביתהספר: "חט\"ב רגבים" },
    { מפקח: "מירה יובל", בעלותמשכית: "בעלות", ותק: "18", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340190", שםביתהספר: "אליאנס" },
    { מפקח: "", בעלותמשכית: "משכית", ותק: "10", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "344101", שםביתהספר: "בסמת החדש" },
    { מפקח: "מירה יובל", בעלותמשכית: "בעלות", ותק: "4", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340315", שםביתהספר: "עירוני ה" },
    { מפקח: "דברת עייני", בעלותמשכית: "משכית", ותק: "5", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חנ\"מ", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "320036", שםביתהספר: "גניגר" },
    { מפקח: "מירה יובל", בעלותמשכית: "", ותק: "11", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "344093", שםביתהספר: "ליאובק" },
    { מפקח: "מירה יובל", בעלותמשכית: "בעלות", ותק: "2", השתלמויות: "רכזים א+ב", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340612", שםביתהספר: "תיכון חיפה" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "8", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "ט'+חט\"ע", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "370403", שםביתהספר: "תיכון לתיירות ומלונאות" },
    { מפקח: "מירה יובל", בעלותמשכית: "", ותק: "1", השתלמויות: "תעבורתי ונגישות", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "חיפה", סמלמוסד: "340208", שםביתהספר: "חוגים" },
    { מפקח: "מירה יובל", בעלותמשכית: "", ותק: "5", השתלמויות: "רכזים א' + תעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "קרית חיים", סמלמוסד: "340133", שםביתהספר: "תיכון קרית חיים" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "קרית ים", סמלמוסד: "340042", שםביתהספר: "מקיף דתי ע\"ש לוינסון" },
    { מפקח: "", בעלותמשכית: "", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "קרית ים", סמלמוסד: "344416", שםביתהספר: "תיכון מקיף ע\" ש רבין" },
    { מפקח: "זלי מירון", בעלותמשכית: "בעלות", ותק: "24", השתלמויות: "רכזים, תעבורתי ב' ונגישות", חינוךתעבורתי: "", כיתותט: "", דוגלגלי: "", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "", שםביתהספר: "" },
    { מפקח: "שחק סגל", בעלותמשכית: "בעלות", ותק: "11", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "384008", שםביתהספר: "עתיד קרית מוצקין" },
    { מפקח: "", בעלותמשכית: "", ותק: "7", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "340034", שםביתהספר: "אורט קריית מוצקין" },
    { מפקח: "זלי מירון", בעלותמשכית: "משכית", ותק: "3", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "", כיתותט: "לא", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "344374", שםביתהספר: "יונתן נתניהו" },
    { מפקח: "", בעלותמשכית: "משכית", ותק: "5", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "", כיתותט: "כן", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "344366", שםביתהספר: "אורט רבין" },
    { מפקח: "", בעלותמשכית: "משכית", ותק: "5", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "", כיתותט: "כן", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "קרית מוצקין", סמלמוסד: "384685", שםביתהספר: "אורט רמון" },
    { מפקח: "", בעלותמשכית: "משכית", ותק: "5", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "", כיתותט: "לא", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "קרית ביאליק", סמלמוסד: "344218", שםביתהספר: "חט\"ב אפק" },
    { מפקח: "", בעלותמשכית: "", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "קרית ביאליק", סמלמוסד: "370312", שםביתהספר: "אורט ביאליק" },
    { מפקח: "זלי מירון", בעלותמשכית: "בעלות", ותק: "6", השתלמויות: "רכזים, נגישות ובטיחות", חינוךתעבורתי: "", כיתותט: "", דוגלגלי: "", שלבמדריכה: "סיגל", רשות: "", סמלמוסד: "", שםביתהספר: "" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "", ותק: "2", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ב", שלבמדריכה: "סיגל", רשות: "קרית אתא", סמלמוסד: "342113", שםביתהספר: "רוגוזין" },
    { מפקח: "יעל בלום", בעלותמשכית: "משכית", ותק: "11", השתלמויות: "רכזים א'+ב'", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "", שלבמדריכה: "סיגל", רשות: "קרית אתא", סמלמוסד: "344473", שםביתהספר: "ישיבה תיכונית" },
    { מפקח: "יעל בלום", בעלותמשכית: "", ותק: "4", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "סיגל", רשות: "קרית אתא", סמלמוסד: "340125", שםביתהספר: "אולפנית שחם" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "סיגל", רשות: "נשר", סמלמוסד: "340091", שםביתהספר: "מקיף נשר" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "בעלות", ותק: "9", השתלמויות: "רכזים ותיקים", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "בנימינה גבעת עדה", סמלמוסד: "370395", שםביתהספר: "כרמים" },
    { מפקח: "דברת עייני", בעלותמשכית: "משכית", ותק: "2", השתלמויות: "רכזים א' + ב", חינוךתעבורתי: "", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "בנימינה גבעת עדה", סמלמוסד: "353706", שםביתהספר: "הרים חנ\"מ" },
    { מפקח: "יעל בלום", בעלותמשכית: "בעלות", ותק: "7", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "זכרון יעקב", סמלמוסד: "374249", שםביתהספר: "תיכון פלך" },
    { מפקח: "דברת עייני", בעלותמשכית: "משכית", ותק: "2", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "עמית", רשות: "זכרון יעקב", סמלמוסד: "320317", שםביתהספר: "רננים חנ\"מ" },
    { מפקח: "", בעלותמשכית: "", ותק: "", השתלמויות: "", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "344200", שםביתהספר: "אולפנית מבשרת ברוך" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "6", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "370072", שםביתהספר: "הרב תחומי למדעים ולאמנויות, חדרה" },
    { מפקח: "יעל בלום", בעלותמשכית: "בעלות", ותק: "13", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "340356", שםביתהספר: "ישיבת בנ\"ע חדרה" },
    { מפקח: "יעל בלום", בעלותמשכית: "בעלות", ותק: "3", השתלמויות: "רכזים א' + ב", חינוךתעבורתי: "", כיתותט: "", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "719724", שםביתהספר: "שש שנתי יש\"י (מדעים ויהדות)" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "משכית", ותק: "1", השתלמויות: "רכזים א' + ב", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "339541", שםביתהספר: "תיכון גבעול" },
    { מפקח: "דברת עייני", בעלותמשכית: "בעלות", ותק: "2", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "431172", שםביתהספר: "אדנים (חנ\"מ)" },
    { מפקח: "", בעלותמשכית: "בעלות", ותק: "", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "340281", שםביתהספר: "תיכון חדרה" },
    { מפקח: "שחק סגל", בעלותמשכית: "בעלות", ותק: "11", השתלמויות: "רכזים ונגישות", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "עמית", רשות: "הרדח", סמלמוסד: "370486", שםביתהספר: "תיכון טכנולוגי נעמת חדרה" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "בעלות", ותק: "1", השתלמויות: "תעבורתי", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "שירח", סמלמוסד: "646588", שםביתהספר: "נעימת הלב" },
    { מפקח: "אירית פז", בעלותמשכית: "משכית", ותק: "1", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "חריש", סמלמוסד: "367748", שםביתהספר: "פסגת אמיר" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "בעלות", ותק: "9", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "פרדס חנה - כרכור", סמלמוסד: "380030", שםביתהספר: "אורט חקלאי פרדס חנה" },
    { מפקח: "יעל בלום", בעלותמשכית: "", ותק: "22", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "פרדס חנה-כרכור", סמלמוסד: "370304", שםביתהספר: "אולפנית אמונה אלישבע" },
    { מפקח: "יעל בלום", בעלותמשכית: "בעלות", ותק: "7", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "אור עקיבא", סמלמוסד: "342170", שםביתהספר: "אולפנית \"אמי\"ת שחר" },
    { מפקח: "שחק סגל", בעלותמשכית: "בעלות", ותק: "7", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "ט + חט\"ע", שלבמדריכה: "עמית", רשות: "אור עקיבא", סמלמוסד: "370262", שםביתהספר: "אמית האופק" },
    { מפקח: "יעל בלום", בעלותמשכית: "משכית", ותק: "6", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "אור עקיבא", סמלמוסד: "344598", שםביתהספר: "נתיבות דרור" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "משכית", ותק: "23", השתלמויות: "הכל", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "אור עקיבא", סמלמוסד: "344440", שםביתהספר: "קריית החינוך אמי\"ת עתידים" },
    { מפקח: "מירה יובל", בעלותמשכית: "", ותק: "1", השתלמויות: "חינוך תעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "חט\"ע", שלבמדריכה: "עמית", רשות: "הפיח", סמלמוסד: "340018", שםביתהספר: "קבוא" },
    { מפקח: "יוסי שטרית", בעלותמשכית: "משכית", ותק: "12", השתלמויות: "רכזים א + תעבורתי", חינוךתעבורתי: "כן", כיתותט: "כן", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "טירת כרמל", סמלמוסד: "370122", שםביתהספר: "שפיןמן" },
    { מפקח: "דברת עייני", בעלותמשכית: "", ותק: "18", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "", סמלמוסד: "322040", שםביתהספר: "מאור חנ\"מ" },
    { מפקח: "", בעלותמשכית: "", ותק: "", השתלמויות: "רכזים ותעבורתי", חינוךתעבורתי: "כן", כיתותט: "לא", דוגלגלי: "שש שנתי", שלבמדריכה: "עמית", רשות: "טירת כרמל", סמלמוסד: "370254", שםביתהספר: "דרכא אריאל" },
    { מפקח: "יעל בלום", בעלותמשכית: "", ותק: "6", השתלמויות: "", חינוךתעבורתי: "", כיתותט: "", דוגלגלי: "", שלבמדריכה: "עמית", רשות: "", סמלמוסד: "", שםביתהספר: "" }
  ]);

  const [activeTab, setActiveTab] = useState('overview');
  const [filterSupervisor, setFilterSupervisor] = useState('');
  const [filterRegion, setFilterRegion] = useState('');
  const [filterStage, setFilterStage] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // ניתוח נתונים מקיף
  const analytics = useMemo(() => {
    const filteredData = data.filter(item => 
      (filterSupervisor === '' || item.מפקח === filterSupervisor) &&
      (filterRegion === '' || item.שלבמדריכה === filterRegion) &&
      (filterStage === '' || item.דוגלגלי === filterStage)
    );

    // ניתוח מפקחים
    const supervisors = {};
    filteredData.forEach(item => {
      if (item.מפקח && item.מפקח !== '') {
        if (!supervisors[item.מפקח]) {
          supervisors[item.מפקח] = { 
            count: 0, 
            seniority: 0, 
            withTraffic: 0, 
            withGrade9: 0,
            withTwoWheeler: 0,
            ownership: 0,
            internship: 0
          };
        }
        supervisors[item.מפקח].count++;
        if (item.ותק) supervisors[item.מפקח].seniority = Math.max(supervisors[item.מפקח].seniority, parseInt(item.ותק) || 0);
        if (item.חינוךתעבורתי === 'כן') supervisors[item.מפקח].withTraffic++;
        if (item.כיתותט === 'כן') supervisors[item.מפקח].withGrade9++;
        if (item.דוגלגלי && item.דוגלגלי.includes('שש')) supervisors[item.מפקח].withTwoWheeler++;
        if (item.בעלותמשכית === 'בעלות') supervisors[item.מפקח].ownership++;
        if (item.השתלמויות && item.השתלמויות !== '') supervisors[item.מפקח].internship++;
      }
    });

    // ניתוח רשויות
    const authorities = {};
    filteredData.forEach(item => {
      if (item.רשות && item.רשות !== '') {
        if (!authorities[item.רשות]) {
          authorities[item.רשות] = { count: 0, withTraffic: 0, withGrade9: 0 };
        }
        authorities[item.רשות].count++;
        if (item.חינוךתעבורתי === 'כן') authorities[item.רשות].withTraffic++;
        if (item.כיתותט === 'כן') authorities[item.רשות].withGrade9++;
      }
    });

    // ניתוח סוגי השתלמויות
    const trainingTypes = {};
    filteredData.forEach(item => {
      if (item.השתלמויות && item.השתלמויות !== '') {
        const types = item.השתלמויות.split(',').map(t => t.trim());
        types.forEach(type => {
          trainingTypes[type] = (trainingTypes[type] || 0) + 1;
        });
      }
    });

    // ניתוח שלבי חינוך
    const educationStages = {};
    filteredData.forEach(item => {
      if (item.דוגלגלי && item.דוגלגלי !== '') {
        educationStages[item.דוגלגלי] = (educationStages[item.דוגלגלי] || 0) + 1;
      }
    });

    // ניתוח אזורי פעילות
    const regions = {};
    filteredData.forEach(item => {
      if (item.שלבמדריכה && item.שלבמדריכה !== '') {
        regions[item.שלבמדריכה] = (regions[item.שלבמדריכה] || 0) + 1;
      }
    });

    return {
      totalSchools: filteredData.length,
      supervisors,
      authorities,
      trainingTypes,
      educationStages,
      regions,
      withTrafficEducation: filteredData.filter(d => d.חינוךתעבורתי === 'כן').length,
      withGrade9: filteredData.filter(d => d.כיתותט === 'כן').length,
      ownershipCount: filteredData.filter(d => d.בעלותמשכית === 'בעלות').length,
      internshipCount: filteredData.filter(d => d.בעלותמשכית === 'משכית').length
    };
  }, [data, filterSupervisor, filterRegion, filterStage]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B9D'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* כותרת */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <AlertCircle className="text-blue-600" size={36} />
                דשבורד זהירות בדרכים - מחוז חיפה
              </h1>
              <p className="text-gray-600 mt-2">ניתוח מקיף ואינטראקטיבי של נתוני בתי ספר ומפקחים</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
            >
              <Plus size={20} />
              הוסף רשומה
            </button>
          </div>
        </div>

        {/* סטטיסטיקות מרכזיות */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">סה״כ בתי ספר</p>
                <p className="text-3xl font-bold text-blue-600">{analytics.totalSchools}</p>
              </div>
              <School className="text-blue-600" size={40} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">מפקחים פעילים</p>
                <p className="text-3xl font-bold text-green-600">{Object.keys(analytics.supervisors).length}</p>
              </div>
              <Users className="text-green-600" size={40} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">בתי ספר עם חינוך תעבורתי</p>
                <p className="text-3xl font-bold text-purple-600">{analytics.withTrafficEducation}</p>
                <p className="text-xs text-gray-500">{((analytics.withTrafficEducation / analytics.totalSchools) * 100).toFixed(1)}%</p>
              </div>
              <TrendingUp className="text-purple-600" size={40} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">בתי ספר עם כיתות ט׳</p>
                <p className="text-3xl font-bold text-orange-600">{analytics.withGrade9}</p>
                <p className="text-xs text-gray-500">{((analytics.withGrade9 / analytics.totalSchools) * 100).toFixed(1)}%</p>
              </div>
              <Award className="text-orange-600" size={40} />
            </div>
          </div>
        </div>

        {/* פילטרים */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="text-gray-600" size={24} />
            <h3 className="text-xl font-bold text-gray-800">סינון נתונים</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select 
              value={filterSupervisor}
              onChange={(e) => setFilterSupervisor(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">כל המפקחים</option>
              {[...new Set(data.map(d => d.מפקח).filter(m => m))].map(supervisor => (
                <option key={supervisor} value={supervisor}>{supervisor}</option>
              ))}
            </select>
            
            <select 
              value={filterRegion}
              onChange={(e) => setFilterRegion(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">כל האזורים</option>
              {[...new Set(data.map(d => d.שלבמדריכה).filter(r => r))].map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            
            <select 
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">כל שלבי החינוך</option>
              {[...new Set(data.map(d => d.דוגלגלי).filter(s => s))].map(stage => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
        </div>

        {/* טאבים */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b overflow-x-auto">
            {['overview', 'supervisors', 'authorities', 'training', 'stages', 'insights'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium transition whitespace-nowrap ${
                  activeTab === tab 
                    ? 'border-b-2 border-blue-600 text-blue-600' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab === 'overview' && 'סקירה כללית'}
                {tab === 'supervisors' && 'מפקחים'}
                {tab === 'authorities' && 'רשויות'}
                {tab === 'training' && 'השתלמויות'}
                {tab === 'stages' && 'שלבי חינוך'}
                {tab === 'insights' && 'תובנות והמלצות'}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* סקירה כללית */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-bold mb-4 text-gray-800">התפלגות לפי אזור</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={Object.entries(analytics.regions).map(([name, value]) => ({ name, value }))}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {Object.entries(analytics.regions).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-bold mb-4 text-gray-800">התפלגות שלבי חינוך</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={Object.entries(analytics.educationStages).map(([name, value]) => ({ name, value }))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                    <h4 className="text-lg font-semibold mb-2">שיעור חינוך תעבורתי</h4>
                    <p className="text-4xl font-bold">{((analytics.withTrafficEducation / analytics.totalSchools) * 100).toFixed(1)}%</p>
                    <p className="text-sm mt-2">{analytics.withTrafficEducation} מתוך {analytics.totalSchools} בתי ספר</p>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
                    <h4 className="text-lg font-semibold mb-2">שיעור הכנה לכיתות ט׳</h4>
                    <p className="text-4xl font-bold">{((analytics.withGrade9 / analytics.totalSchools) * 100).toFixed(1)}%</p>
                    <p className="text-sm mt-2">{analytics.withGrade9} מתוך {analytics.totalSchools} בתי ספר</p>
                  </div>
                </div>
              </div>
            )}

            {/* מפקחים */}
            {activeTab === 'supervisors' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">ניתוח מפקחים</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">שם מפקח</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">מספר בתי ספר</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">ותק מקסימלי</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">עם חינוך תעבורתי</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">עם כיתות ט׳</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">שש שנתי</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {Object.entries(analytics.supervisors).map(([name, stats]) => (
                        <tr key={name} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{name}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{stats.count}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{stats.seniority} שנים</td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {stats.withTraffic} ({((stats.withTraffic / stats.count) * 100).toFixed(0)}%)
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {stats.withGrade9} ({((stats.withGrade9 / stats.count) * 100).toFixed(0)}%)
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-700">
                            {stats.withTwoWheeler} ({((stats.withTwoWheeler / stats.count) * 100).toFixed(0)}%)
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* רשויות */}
            {activeTab === 'authorities' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">התפלגות רשויות</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={Object.entries(analytics.authorities)
                    .map(([name, stats]) => ({ 
                      name, 
                      'סה״כ בתי ספר': stats.count,
                      'עם חינוך תעבורתי': stats.withTraffic,
                      'עם כיתות ט׳': stats.withGrade9
                    }))
                    .sort((a, b) => b['סה״כ בתי ספר'] - a['סה״כ בתי ספר'])
                    .slice(0, 15)
                  }>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={120} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="סה״כ בתי ספר" fill="#8884d8" />
                    <Bar dataKey="עם חינוך תעבורתי" fill="#82ca9d" />
                    <Bar dataKey="עם כיתות ט׳" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* השתלמויות */}
            {activeTab === 'training' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">סוגי השתלמויות</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={Object.entries(analytics.trainingTypes)
                    .map(([name, value]) => ({ name, value }))
                    .sort((a, b) => b.value - a.value)
                  }>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={120} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <h4 className="font-bold text-gray-800 mb-2">בעלות</h4>
                    <p className="text-3xl font-bold text-blue-600">{analytics.ownershipCount}</p>
                    <p className="text-sm text-gray-600">{((analytics.ownershipCount / analytics.totalSchools) * 100).toFixed(1)}% מסך בתי הספר</p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6">
                    <h4 className="font-bold text-gray-800 mb-2">משכית</h4>
                    <p className="text-3xl font-bold text-green-600">{analytics.internshipCount}</p>
                    <p className="text-sm text-gray-600">{((analytics.internshipCount / analytics.totalSchools) * 100).toFixed(1)}% מסך בתי הספר</p>
                  </div>
                </div>
              </div>
            )}

            {/* שלבי חינוך */}
            {activeTab === 'stages' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">פילוח שלבי חינוך</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={Object.entries(analytics.educationStages).map(([name, value]) => ({ name, value }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(analytics.educationStages).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="space-y-3">
                    {Object.entries(analytics.educationStages)
                      .sort((a, b) => b[1] - a[1])
                      .map(([stage, count], index) => (
                        <div key={stage} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-800">{stage}</span>
                            <span className="text-2xl font-bold" style={{ color: COLORS[index % COLORS.length] }}>
                              {count}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-500"
                              style={{ 
                                width: `${(count / analytics.totalSchools) * 100}%`,
                                backgroundColor: COLORS[index % COLORS.length]
                              }}
                            />
                          </div>
                          <p className="text-xs text-gray-600 mt-1">
                            {((count / analytics.totalSchools) * 100).toFixed(1)}% מסך בתי הספר
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* תובנות והמלצות */}
            {activeTab === 'insights' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">תובנות מרכזיות והמלצות לפעולה</h3>
                
                {/* תובנות כלליות */}
                <div className="bg-blue-50 border-r-4 border-blue-500 rounded-lg p-6">
                  <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                    <TrendingUp size={20} />
                    תובנות כלליות
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>במחוז חיפה פועלים <strong>{analytics.totalSchools}</strong> בתי ספר עם <strong>{Object.keys(analytics.supervisors).length}</strong> מפקחים פעילים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span><strong>{((analytics.withTrafficEducation / analytics.totalSchools) * 100).toFixed(1)}%</strong> מבתי הספר כוללים חינוך תעבורתי - שיעור גבוה המעיד על מודעות לנושא</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>רק <strong>{((analytics.withGrade9 / analytics.totalSchools) * 100).toFixed(1)}%</strong> מבתי הספר כוללים תוכניות לכיתות ט׳ - פוטנציאל לצמיחה</span>
                    </li>
                  </ul>
                </div>

                {/* ניתוח מפקחים */}
                <div className="bg-green-50 border-r-4 border-green-500 rounded-lg p-6">
                  <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <Users size={20} />
                    ניתוח מפקחים
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    {Object.entries(analytics.supervisors)
                      .sort((a, b) => b[1].count - a[1].count)
                      .slice(0, 3)
                      .map(([name, stats]) => (
                        <li key={name} className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          <span>
                            <strong>{name}</strong> מפקח על {stats.count} בתי ספר עם ותק של {stats.seniority} שנים - 
                            {stats.withTraffic === stats.count 
                              ? ' כל בתי הספר כוללים חינוך תעבורתי ✓'
                              : ` יש לשפר את שיעור החינוך התעבורתי (${((stats.withTraffic / stats.count) * 100).toFixed(0)}%)`
                            }
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* המלצות לפעולה */}
                <div className="bg-orange-50 border-r-4 border-orange-500 rounded-lg p-6">
                  <h4 className="font-bold text-orange-900 mb-3 flex items-center gap-2">
                    <AlertCircle size={20} />
                    המלצות מרכזיות לפעולה
                  </h4>
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">1. הרחבת חינוך תעבורתי בכיתות ט׳</h5>
                      <p className="text-sm text-gray-700 mb-2">
                        נכון להיום רק {analytics.withGrade9} בתי ספר ({((analytics.withGrade9 / analytics.totalSchools) * 100).toFixed(1)}%) 
                        מציעים תוכניות לכיתות ט׳.
                      </p>
                      <p className="text-sm font-medium text-orange-700">
                        ← יעד: להגדיל ל-50% תוך שנתיים באמצעות תוכנית הכשרה ממוקדת
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">2. איזון עומס בין מפקחים</h5>
                      <p className="text-sm text-gray-700 mb-2">
                        קיימת שונות משמעותית במספר בתי הספר לכל מפקח - 
                        מפקח בודד מפקח על עד {Math.max(...Object.values(analytics.supervisors).map(s => s.count))} בתי ספר.
                      </p>
                      <p className="text-sm font-medium text-orange-700">
                        ← יעד: לאזן את העומס ל-8-12 בתי ספר למפקח
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">3. חיזוק ההשתלמויות המקצועיות</h5>
                      <p className="text-sm text-gray-700 mb-2">
                        {analytics.internshipCount} בתי ספר ({((analytics.internshipCount / analytics.totalSchools) * 100).toFixed(1)}%) 
                        במעמד משכית - יש להגדיל את מספר ההשתלמויות.
                      </p>
                      <p className="text-sm font-medium text-orange-700">
                        ← יעד: 3 השתלמויות שנתיות לכל מפקח כברירת מחדל
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">4. התאמה לשלבי חינוך שונים</h5>
                      <p className="text-sm text-gray-700 mb-2">
                        בתי ספר בשלב "שש שנתי" מהווים חלק משמעותי - יש לפתח תוכניות ייעודיות.
                      </p>
                      <p className="text-sm font-medium text-orange-700">
                        ← יעד: פיתוח 3 תוכניות לימוד ייעודיות לפי שלבי גיל
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">5. מעקב ובקרה שוטפים</h5>
                      <p className="text-sm text-gray-700 mb-2">
                        חשוב ליצור מנגנון מעקב רציף אחר יישום התוכניות וההשתלמויות.
                      </p>
                      <p className="text-sm font-medium text-orange-700">
                        ← יעד: דוחות רבעוניים ומפגשי סטטוס חודשיים
                      </p>
                    </div>
                  </div>
                </div>

                {/* אזורים הדורשים תשומת לב */}
                <div className="bg-red-50 border-r-4 border-red-500 rounded-lg p-6">
                  <h4 className="font-bold text-red-900 mb-3">אזורים הדורשים תשומת לב מיוחדת</h4>
                  <div className="space-y-2">
                    {Object.entries(analytics.authorities)
                      .filter(([name, stats]) => (stats.withTraffic / stats.count) < 0.7)
                      .sort((a, b) => (a[1].withTraffic / a[1].count) - (b[1].withTraffic / b[1].count))
                      .slice(0, 5)
                      .map(([name, stats]) => (
                        <div key={name} className="bg-white rounded p-3">
                          <span className="font-medium">{name}</span>
                          <span className="text-sm text-gray-600 mr-2">
                            - רק {stats.withTraffic} מתוך {stats.count} בתי ספר 
                            ({((stats.withTraffic / stats.count) * 100).toFixed(0)}%) עם חינוך תעבורתי
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* טופס הוספת רשומה */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">הוספת רשומה חדשה</h3>
                <button 
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const newRecord = {
                  מפקח: formData.get('supervisor'),
                  בעלותמשכית: formData.get('type'),
                  ותק: formData.get('seniority'),
                  השתלמויות: formData.get('training'),
                  חינוךתעבורתי: formData.get('trafficEdu'),
                  כיתותט: formData.get('grade9'),
                  דוגלגלי: formData.get('stage'),
                  שלבמדריכה: formData.get('region'),
                  רשות: formData.get('authority'),
                  סמלמוסד: formData.get('code'),
                  שםביתהספר: formData.get('schoolName')
                };
                setData([...data, newRecord]);
                setShowAddForm(false);
                alert('הרשומה נוספה בהצלחה!');
              }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input name="supervisor" placeholder="שם מפקח" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <select name="type" className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">בחר סוג</option>
                    <option value="בעלות">בעלות</option>
                    <option value="משכית">משכית</option>
                  </select>
                  <input name="seniority" type="number" placeholder="ותק (שנים)" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <input name="training" placeholder="השתלמויות" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <select name="trafficEdu" className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">חינוך תעבורתי</option>
                    <option value="כן">כן</option>
                    <option value="לא">לא</option>
                  </select>
                  <select name="grade9" className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">כיתות ט׳</option>
                    <option value="כן">כן</option>
                    <option value="לא">לא</option>
                  </select>
                  <input name="stage" placeholder="שלב חינוך" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <select name="region" className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option value="">בחר אזור</option>
                    <option value="סיגל">סיגל</option>
                    <option value="עמית">עמית</option>
                  </select>
                  <input name="authority" placeholder="רשות" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <input name="code" placeholder="סמל מוסד" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <input name="schoolName" placeholder="שם בית הספר" className="w-full px-4 py-2 border border-gray-300 rounded-lg md:col-span-2" />
                </div>
                
                <div className="flex gap-4 justify-end mt-6">
                  <button 
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    ביטול
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    שמור
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* הערת כותרת תחתונה */}
        <div className="bg-white rounded-lg shadow-lg p-4 text-center text-sm text-gray-600">
          <p>דשבורד זהירות בדרכים | מחוז חיפה | עודכן לאחרונה: {new Date().toLocaleDateString('he-IL')}</p>
          <p className="mt-1">לשאלות ובעיות טכניות, נא לפנות למנהל המערכת</p>
        </div>
      </div>
    </div>
  );
};

export default TrafficSafetyDashboard;