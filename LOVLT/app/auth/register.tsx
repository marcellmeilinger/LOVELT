import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Switch } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { Colors } from '../../constants/Colors';
import ErrorNotification from '../../components/ErrorNotification';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');

    // Date of Birth
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Checkboxes
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const [ageConfirmed, setAgeConfirmed] = useState(false);
    const [newsletter, setNewsletter] = useState(false);

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const router = useRouter();

    const validateAge = () => {
        const birthDate = new Date(`${year}-${month}-${day}`);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age >= 18;
    };

    async function signUpWithEmail() {
        setLoading(true);
        setErrorMsg('');

        // Basic Validation
        if (!firstName || !lastName || !username || !day || !month || !year || !email || !password) {
            setErrorMsg('Please fill in all required fields.');
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setErrorMsg('Passwords do not match.');
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setErrorMsg('Password must be at least 6 characters.');
            setLoading(false);
            return;
        }

        if (!validateAge()) {
            setErrorMsg('You must be at least 18 years old to register.');
            setLoading(false);
            return;
        }

        if (!privacyAccepted) {
            setErrorMsg('You must accept the Privacy Policy.');
            setLoading(false);
            return;
        }

        if (!ageConfirmed) {
            setErrorMsg('You must confirm you are 18+.');
            setLoading(false);
            return;
        }

        // Supabase Signup
        const {
            data: { session },
            error,
        } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    username: username,
                    birth_date: `${year}-${month}-${day}`,
                    newsletter_opt_in: newsletter,
                },
            },
        });

        if (error) {
            setErrorMsg(error.message);
        } else {
            if (!session) {
                // Email confirmation required
                setErrorMsg('Please check your inbox for email verification!');
            } else {
                // Success - Navigate to Onboarding
                router.replace('/onboarding/step1_identity');
            }
        }
        setLoading(false);
    }

    const renderCheckbox = (value: boolean, setValue: (v: boolean) => void, text: string, subtext?: string) => (
        <TouchableOpacity style={styles.checkboxContainer} onPress={() => setValue(!value)}>
            <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                {value && <Ionicons name="checkmark" size={16} color="white" />}
            </View>
            <View style={styles.checkboxTextContainer}>
                <Text style={styles.checkboxText}>{text}</Text>
                {subtext && <Text style={styles.checkboxSubtext}>{subtext}</Text>}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.mainContainer}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.appName}>LOVLT</Text>
                    <Text style={styles.subtitle}>Create Account</Text>
                </View>

                {/* Personal Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Details</Text>
                    <View style={styles.row}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginRight: 10 }]}
                            placeholder="First Name"
                            placeholderTextColor={Colors.textSecondary}
                            value={firstName}
                            onChangeText={setFirstName}
                        />
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            placeholder="Last Name"
                            placeholderTextColor={Colors.textSecondary}
                            value={lastName}
                            onChangeText={setLastName}
                        />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        placeholderTextColor={Colors.textSecondary}
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                    />
                </View>

                {/* Date of Birth */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Date of Birth</Text>
                    <View style={styles.row}>
                        <TextInput
                            style={[styles.input, { flex: 1, marginRight: 10 }]}
                            placeholder="DD"
                            placeholderTextColor={Colors.textSecondary}
                            value={day}
                            onChangeText={setDay}
                            keyboardType="numeric"
                            maxLength={2}
                        />
                        <TextInput
                            style={[styles.input, { flex: 1, marginRight: 10 }]}
                            placeholder="MM"
                            placeholderTextColor={Colors.textSecondary}
                            value={month}
                            onChangeText={setMonth}
                            keyboardType="numeric"
                            maxLength={2}
                        />
                        <TextInput
                            style={[styles.input, { flex: 1.5 }]}
                            placeholder="YYYY"
                            placeholderTextColor={Colors.textSecondary}
                            value={year}
                            onChangeText={setYear}
                            keyboardType="numeric"
                            maxLength={4}
                        />
                    </View>
                </View>

                {/* Account Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Data</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor={Colors.textSecondary}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor={Colors.textSecondary}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Confirm Password"
                        placeholderTextColor={Colors.textSecondary}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry
                    />
                </View>

                {/* Legal & Marketing */}
                <View style={styles.section}>
                    {renderCheckbox(privacyAccepted, setPrivacyAccepted, "I accept the Data Privacy Policy *")}
                    {renderCheckbox(ageConfirmed, setAgeConfirmed, "I confirm I am at least 18 years old *")}
                    {renderCheckbox(newsletter, setNewsletter, "Subscribe to Premium Newsletter (Optional)")}
                </View>

                <TouchableOpacity style={styles.button} onPress={signUpWithEmail} disabled={loading}>
                    {loading ? <ActivityIndicator color={Colors.background} /> : <Text style={styles.buttonText}>Sign Up</Text>}
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <Link href="/auth/login" asChild>
                        <TouchableOpacity>
                            <Text style={styles.link}>Sign In</Text>
                        </TouchableOpacity>
                    </Link>
                </View>

                {/* Spacer for ErrorNotification */}
                <View style={{ height: 80 }} />
            </ScrollView>

            <ErrorNotification
                message={errorMsg}
                onDismiss={() => setErrorMsg('')}
                style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
        justifyContent: 'center',
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
        marginTop: 40,
    },
    appName: {
        fontSize: 48,
        fontWeight: 'bold',
        color: Colors.primary,
        letterSpacing: 4,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 24,
        color: Colors.secondary,
        fontWeight: '500',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 10,
        marginLeft: 5,
    },
    row: {
        flexDirection: 'row',
    },
    input: {
        backgroundColor: Colors.inputBackground,
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: Colors.border,
        color: Colors.text,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.primary,
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: Colors.primary,
    },
    checkboxTextContainer: {
        flex: 1,
    },
    checkboxText: {
        color: Colors.text,
        fontSize: 14,
    },
    checkboxSubtext: {
        color: Colors.textSecondary,
        fontSize: 12,
    },
    button: {
        backgroundColor: Colors.primary,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        marginTop: 10,
    },
    buttonText: {
        color: Colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
    footerText: {
        color: Colors.textSecondary,
    },
    link: {
        color: Colors.primary,
        fontWeight: 'bold',
        marginLeft: 5,
    },
});
