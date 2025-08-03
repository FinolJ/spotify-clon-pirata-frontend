import { FC } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  Text,
  Alert,
} from "react-native";

interface FormField {
  name: string;
  label?: string;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  required?: boolean;
}

interface FormProps {
  fields: FormField[];
  formData: { [key: string]: string };
  setFormData: (data: { [key: string]: string }) => void;
  onSubmit: (formData: { [key: string]: string }) => void;
  containerStyle?: object;
  labelStyle?: object;
  inputStyle?: object;
  placeholderTextColor?: string;
  buttonStyle?: object;
  buttonTextStyle?: object;
  buttonLabel?: string;
}

const Form: FC<FormProps> = ({
  fields,
  formData,
  setFormData,
  onSubmit,
  containerStyle,
  labelStyle,
  inputStyle,
  placeholderTextColor,
  buttonStyle,
  buttonTextStyle,
  buttonLabel = "Submit",
}) => {
  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    for (const field of fields) {
      if (field.required && !formData[field.name]) {
        Alert.alert(
          "Validation Error",
          `${field.label || field.name} is required.`
        );
        return;
      }
    }
    onSubmit(formData);
  };

  return (
    <View style={[styles.formContainer, containerStyle]}>
      {fields.map((field) => (
        <View key={field.name} style={styles.fieldContainer}>
          {field.label && (
            <Text style={[styles.label, labelStyle]}>{field.label}</Text>
          )}
          <TextInput
            placeholder={field.placeholder}
            placeholderTextColor={placeholderTextColor}
            secureTextEntry={field.secureTextEntry}
            keyboardType={field.keyboardType}
            autoCapitalize={field.autoCapitalize}
            value={formData[field.name] || ""}
            onChangeText={(value) => handleChange(field.name, value)}
            style={[styles.input, inputStyle]}
          />
        </View>
      ))}
      <Pressable style={[styles.button, buttonStyle]} onPress={handleSubmit}>
        <Text style={[styles.buttonText, buttonTextStyle]}>{buttonLabel}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    width: "100%",
  },
  fieldContainer: {
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 5,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    color: "white",
  },
  button: {
    padding: 10,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    color: "white",
  },
});

export default Form;
